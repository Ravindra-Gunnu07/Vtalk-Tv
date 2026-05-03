import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Users, Play } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      <img
        src="/vtalk-bg.jpg"
        alt="VTALK TV background"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center text-center gap-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/90 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
              </span>
              Live Broadcasting
            </div>
          </motion.div>

          <motion.h1
            className="max-w-4xl text-5xl font-bold leading-tight text-white sm:text-6xl md:text-7xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            Real Voices. Real Stories. Real Impact.
          </motion.h1>

          <motion.p
            className="max-w-2xl text-base leading-relaxed text-white/80 md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
          >
            Delivering authentic interviews, powerful discussions, and voices that shape society.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
          >
            <a href="https://www.youtube.com/@VtalkTV" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="rounded-full h-12 px-8 text-base font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 active:scale-95 transition-all duration-200"
                data-testid="button-hero-watch-interviews"
              >
                <Play className="mr-2 h-4 w-4 fill-current" />
                Watch Interviews
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full h-12 px-8 text-base font-semibold border-2 border-white/25 text-white hover:bg-white hover:text-black hover:border-white hover:scale-105 active:scale-95 transition-all duration-200 bg-transparent"
              data-testid="button-hero-learn-more"
            >
              Learn More
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
