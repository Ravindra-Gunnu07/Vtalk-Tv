import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const guests = [
  { id: 1, name: "Guest 1", src: "/gallery1.jpg" },
  { id: 2, name: "Guest 2", src: "/gallery2.jpg" },
  { id: 3, name: "Guest 3", src: "/gallery3.jpg" },
  { id: 4, name: "Guest 4", src: "/gallery4.jpg" },
  { id: 5, name: "Guest 5", src: "/gallery5.jpg" },
  { id: 6, name: "Guest 6", src: "/gallery6.jpg" },
  { id: 7, name: "Guest 7", src: "/gallery7.jpg" },
  { id: 8, name: "Guest 8", src: "/gallery8.jpg" },
  { id: 9, name: "Guest 9", src: "/gallery9.jpg" },
];

const fallbacks = [
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07 },
  }),
};

export default function GuestGallery() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden">
      <Navbar />

      <main className="pt-28 pb-24 px-6 md:px-12 lg:px-20">
        {/* Section header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-bold text-primary tracking-[0.25em] uppercase mb-3">
            Guests
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground">
            Featured Guests
          </h1>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-primary" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1200px] mx-auto">
          {guests.map((guest, i) => (
            <GuestCard key={guest.id} guest={guest} fallback={fallbacks[i]} index={i} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

function GuestCard({
  guest,
  fallback,
  index,
}: {
  guest: { id: number; name: string; src: string };
  fallback: string;
  index: number;
}) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="group relative rounded-2xl overflow-hidden bg-[#111] shadow-xl cursor-pointer"
      style={{ aspectRatio: "4/3" }}
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 0 0 2px rgba(59,130,246,0.7), 0 0 28px rgba(59,130,246,0.5), 0 0 60px rgba(59,130,246,0.2)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 8px 32px rgba(0,0,0,0.4)";
      }}
    >
      {/* Image */}
      <img
        src={guest.src}
        alt={guest.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        onError={(e) => {
          e.currentTarget.src = fallback;
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Neon border frame (visible on hover) */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: "inset 0 0 0 2px rgba(59,130,246,0.5)" }}
      />
    </motion.div>
  );
}
