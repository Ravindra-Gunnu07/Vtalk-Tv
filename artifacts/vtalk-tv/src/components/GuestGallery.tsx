import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const guests = [
  { id: 1, src: "/gallery1.jpg", alt: "VTalk TV Guest 1" },
  { id: 2, src: "/gallery2.jpg", alt: "VTalk TV Guest 2" },
  { id: 3, src: "/gallery3.jpg", alt: "VTalk TV Guest 3" },
  { id: 4, src: "/gallery4.jpg", alt: "VTalk TV Guest 4" },
  { id: 5, src: "/gallery5.jpg", alt: "VTalk TV Guest 5" },
  { id: 6, src: "/gallery6.jpg", alt: "VTalk TV Guest 6" },
  { id: 7, src: "/gallery7.jpg", alt: "VTalk TV Guest 7" },
  { id: 8, src: "/gallery8.jpg", alt: "VTalk TV Guest 8" },
  { id: 9, src: "/gallery9.jpg", alt: "VTalk TV Guest 9" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07, ease: "easeOut" },
  }),
};

export default function GuestGallery() {
  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">
      <Navbar />

      <main className="pt-32 pb-28 px-6 md:px-12 lg:px-20">
        {/* Section header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-bold tracking-[0.28em] uppercase mb-3 text-blue-400">
            Guests
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Featured Guests
          </h1>
          <div className="mt-5 mx-auto w-16 h-1 rounded-full bg-blue-500" />
        </motion.div>

        {/* Responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1200px] mx-auto">
          {guests.map((guest, i) => (
            <GuestCard key={guest.id} guest={guest} index={i} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

function GuestCard({
  guest,
  index,
}: {
  guest: { id: number; src: string; alt: string };
  index: number;
}) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="group relative rounded-2xl overflow-hidden bg-[#111] cursor-pointer"
      style={{
        boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        transition: "box-shadow 0.35s ease, transform 0.35s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow =
          "0 0 0 2px rgba(59,130,246,0.9), 0 0 25px rgba(59,130,246,0.8), 0 0 55px rgba(59,130,246,0.3)";
        el.style.transform = "scale(1.03)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = "0 8px 32px rgba(0,0,0,0.5)";
        el.style.transform = "scale(1)";
      }}
    >
      {/* Image */}
      <div className="h-[300px] w-full overflow-hidden">
        <img
          src={guest.src}
          alt={guest.alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Dark overlay on hover */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-400 pointer-events-none" />

      {/* Neon inner border on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: "inset 0 0 0 2px rgba(59,130,246,0.6)" }}
      />
    </motion.div>
  );
}
