import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Users, Play } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-20 flex items-center overflow-hidden bg-background"
    >
      {/* Background glows */}
      <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full blur-[140px] -z-10" />
      <div className="absolute bottom-0 -left-1/4 w-1/2 h-1/2 bg-secondary/10 rounded-full blur-[140px] -z-10" />

      <div className="w-full px-6 md:px-12 lg:px-20 py-10 md:py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-[1400px] mx-auto">

          {/* Left — Text */}
          <div className="flex flex-col gap-5 z-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 text-secondary border border-secondary/25 font-semibold text-xs tracking-wider uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
                </span>
                Live Broadcasting
              </div>
            </motion.div>

            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <span className="text-foreground">Voices That</span>
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #1D4ED8 0%, #3B82F6 50%, #DC2626 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Inspire.
              </span>
            </motion.h1>

            <motion.p
              className="text-base md:text-lg text-muted-foreground max-w-[520px] leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
            >
              The premier talk TV platform delivering authentic stories, in-depth
              analysis, and professional journalism that connects communities across
              the nation.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-3 mt-2"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
            >
              <Button
                size="lg"
                className="rounded-full h-12 px-8 text-base font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 active:scale-95 transition-all duration-200"
                data-testid="button-hero-watch-now"
              >
                <Play className="w-4 h-4 mr-2 fill-current" />
                Watch Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full h-12 px-8 text-base font-semibold border-2 hover:bg-primary hover:text-white hover:border-primary hover:scale-105 active:scale-95 transition-all duration-200"
                data-testid="button-hero-learn-more"
              >
                Learn More
              </Button>
            </motion.div>

            <motion.div
              className="flex items-center gap-4 pt-6 border-t border-border mt-2"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full bg-muted border-2 border-background overflow-hidden"
                  >
                    <img
                      src={`https://i.pravatar.cc/100?img=${i + 10}`}
                      alt="Subscriber"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-sm font-semibold text-foreground">
                  <Users className="w-4 h-4 text-primary" />
                  23K+ Subscribers
                </div>
                <span className="text-xs text-muted-foreground">Join our growing community</span>
              </div>
            </motion.div>
          </div>

          {/* Right — Visual */}
          <motion.div
            className="relative lg:h-[560px] flex items-center justify-center rounded-3xl overflow-hidden shadow-2xl border border-border/40"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/25 to-transparent mix-blend-overlay z-10" />
            <img
              src="/hero-studio.png"
              alt="Professional TV broadcast studio"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1620286822268-c116c4f9810a?q=80&w=2070&auto=format&fit=crop";
              }}
            />
            {/* Play overlay */}
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <motion.div
                className="w-20 h-20 bg-primary/90 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer shadow-2xl border-2 border-white/20"
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-0 h-0 border-y-8 border-y-transparent border-l-[14px] border-l-white ml-1" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
