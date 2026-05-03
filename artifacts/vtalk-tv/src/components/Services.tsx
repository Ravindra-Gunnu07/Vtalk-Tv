import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Radio, Mic2, Briefcase, Video, Camera, Globe } from "lucide-react";
import logoSrc from "/logo.png";

const servicesData = [
  {
    title: "Live Broadcasting",
    description: "Real-time news and talk shows broadcast to millions with state-of-the-art studio technology.",
    icon: Radio,
    accent: "#1D4ED8",
  },
  {
    title: "Political Coverage",
    description: "In-depth analysis of political events, policy changes, and exclusive interviews with key personalities.",
    icon: Mic2,
    accent: "#DC2626",
  },
  {
    title: "Brand Partnerships",
    description: "Strategic media sponsorships and advertising solutions tailored for premium corporate brands.",
    icon: Briefcase,
    accent: "#7C3AED",
  },
  {
    title: "Event Coverage",
    description: "Professional multi-camera coverage of major national events, conferences, and summits.",
    icon: Video,
    accent: "#0891B2",
  },
  {
    title: "Studio Production",
    description: "End-to-end studio production with cutting-edge equipment and seasoned production teams.",
    icon: Camera,
    accent: "#059669",
  },
  {
    title: "Digital Reach",
    description: "Amplify your message across all digital platforms with our nationwide broadcasting network.",
    icon: Globe,
    accent: "#D97706",
  },
];

// Duplicate for seamless infinite loop
const allCards = [...servicesData, ...servicesData];

export default function Services() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <div className="px-6 md:px-12 lg:px-20 mb-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 max-w-[1400px] mx-auto">
            {/* Logo left */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex-shrink-0"
            >
              <img
                src={logoSrc}
                alt="VTalk TV"
                className="h-16 md:h-20 w-auto object-contain hover:scale-105 hover:opacity-90 transition-all duration-200"
              />
            </motion.div>

            {/* Title right */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="md:text-right"
            >
              <h2 className="text-xs font-bold text-primary tracking-[0.2em] uppercase mb-2">
                Our Expertise
              </h2>
              <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-3">
                Premium Broadcast Services
              </h3>
              <p className="text-base text-muted-foreground max-w-xl md:ml-auto">
                Cutting-edge technology and journalistic integrity delivering unparalleled media experiences.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Auto-scroll marquee */}
        <div
          className="relative overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left fade */}
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, hsl(var(--background)), transparent)" }} />
          {/* Right fade */}
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, hsl(var(--background)), transparent)" }} />

          <div
            ref={trackRef}
            className="flex gap-6 py-4"
            style={{
              width: "max-content",
              animation: "marquee-scroll 28s linear infinite",
              animationPlayState: paused ? "paused" : "running",
            }}
          >
            {allCards.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: typeof servicesData[0] }) {
  const Icon = service.icon;
  return (
    <motion.div
      className="group flex-shrink-0 w-72 rounded-2xl border border-border bg-card p-6 cursor-default transition-all duration-300 relative overflow-hidden"
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          `0 8px 40px ${service.accent}40, 0 0 0 1px ${service.accent}30`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(0,0,0,0.08)";
      }}
    >
      {/* Top accent bar */}
      <div
        className="absolute inset-x-0 top-0 h-1 rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"
        style={{ backgroundColor: service.accent }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${service.accent}18`, color: service.accent }}
      >
        <Icon className="w-6 h-6" />
      </div>

      <h4 className="text-lg font-bold text-foreground mb-2">{service.title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
    </motion.div>
  );
}
