import React, { useState } from "react";
import { motion } from "framer-motion";

const highlightsData = [
  {
    title: "23K+ YouTube Subscribers",
    description: "A rapidly growing community of highly engaged viewers tuning in daily.",
    accent: "#EF4444",
  },
  {
    title: "50+ Live Shows Aired",
    description: "Consistent, high-quality broadcast programming covering the topics that matter.",
    accent: "#3B82F6",
  },
  {
    title: "100+ Public Personalities",
    description: "Exclusive interviews with political figures, thought leaders, and industry experts.",
    accent: "#6366F1",
  },
  {
    title: "5 Years of Excellence",
    description: "Half a decade of delivering trusted news and uncompromising journalistic integrity.",
    accent: "#A855F7",
  },
  {
    title: "Nationwide Reach",
    description: "Broadcasting to audiences across all 50 states via digital and cable syndication.",
    accent: "#14B8A6",
  },
  {
    title: "Award-Winning Journalism",
    description: "Recognized by industry peers for outstanding investigative reporting and coverage.",
    accent: "#F59E0B",
  },
];

const allCards = [...highlightsData, ...highlightsData];

export default function Highlights() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="highlights" className="py-24 bg-card border-y border-border overflow-hidden">
      <div className="px-6 md:px-12 lg:px-20 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2
            className="font-extrabold tracking-[0.18em] uppercase mb-2"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              background: "linear-gradient(135deg, #3B82F6 0%, #A855F7 50%, #3B82F6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            OUR IMPACT
          </h2>
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-1">
            Voices That Matter
          </h3>
        </motion.div>
      </div>

      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, hsl(var(--card)), transparent)" }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, hsl(var(--card)), transparent)" }}
        />

        <div
          className="flex gap-6 py-4"
          style={{
            width: "max-content",
            animation: "marquee-scroll-reverse 26s linear infinite",
            animationPlayState: paused ? "paused" : "running",
          }}
        >
          {allCards.map((highlight, index) => (
            <HighlightCard key={index} highlight={highlight} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HighlightCard({ highlight }: { highlight: typeof highlightsData[0] }) {
  return (
    <motion.div
      className="group flex-shrink-0 w-72 rounded-2xl border border-border bg-background p-6 cursor-default relative overflow-hidden transition-all duration-300"
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 280, damping: 20 }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          `0 8px 36px ${highlight.accent}35, 0 0 0 1px ${highlight.accent}25`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      <div
        className="absolute inset-x-0 top-0 h-1 rounded-t-2xl transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
        style={{ backgroundColor: highlight.accent }}
      />
      <div
        className="w-3 h-3 rounded-full mb-4"
        style={{ backgroundColor: highlight.accent }}
      />
      <h4 className="text-xl font-bold text-foreground mb-3 leading-tight">
        {highlight.title}
      </h4>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {highlight.description}
      </p>
      <div
        className="w-10 h-0.5 rounded-full mt-5 transition-all duration-300 group-hover:w-16"
        style={{ backgroundColor: highlight.accent }}
      />
    </motion.div>
  );
}
