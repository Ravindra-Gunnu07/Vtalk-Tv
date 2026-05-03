import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Image + CEO name close to image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-3"
          >
            {/* Portrait with neon ring */}
            <div className="relative flex items-center justify-center">
              {/* Outer pulsing neon glow */}
              <div
                className="absolute rounded-full neon-ring"
                style={{
                  width: "calc(100% + 20px)",
                  height: "calc(100% + 20px)",
                  top: "-10px",
                  left: "-10px",
                  borderRadius: "50%",
                  border: "2px solid rgba(29,78,216,0.6)",
                }}
              />
              {/* Secondary ring */}
              <div
                className="absolute rounded-full"
                style={{
                  width: "calc(100% + 8px)",
                  height: "calc(100% + 8px)",
                  top: "-4px",
                  left: "-4px",
                  borderRadius: "50%",
                  border: "2px solid rgba(29,78,216,0.3)",
                }}
              />
              {/* Portrait image */}
              <div
                className="w-[260px] h-[260px] md:w-[300px] md:h-[300px] rounded-full border-4 border-primary/40 overflow-hidden relative z-10 bg-muted"
                style={{
                  boxShadow:
                    "0 0 0 4px rgba(29,78,216,0.25), 0 0 32px rgba(29,78,216,0.45), 0 0 72px rgba(29,78,216,0.2)",
                }}
              >
                <img
                  src="/ceo.jpg"
                  alt="D. Niranjan Rao – Founder & CEO"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* CEO name — slightly below image with clear spacing */}
            <motion.p
              className="text-base font-semibold text-foreground text-center mt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              D. Niranjan Rao – Founder &amp; CEO
            </motion.p>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8 pt-4"
          >
            <div>
              <h2 className="text-sm font-bold text-secondary tracking-widest uppercase mb-2">About Us</h2>

              {/* Heading + "10+ Years" badge side by side */}
              <div className="flex flex-wrap items-start gap-4 mb-6">
                <h3 className="text-3xl md:text-5xl font-bold text-foreground leading-tight">
                  Real Voices.<br />Real Stories.
                </h3>
                <motion.div
                  className="mt-1 flex-shrink-0 bg-primary/10 border border-primary/30 rounded-2xl px-4 py-3 shadow-md"
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.25 }}
                >
                  <div className="text-2xl font-bold text-primary">10+</div>
                  <div className="text-xs font-medium text-muted-foreground whitespace-nowrap">Years in Media</div>
                </motion.div>
              </div>

              <p className="text-base text-muted-foreground leading-relaxed">
                Founded with the belief that journalism should empower and unite, VTALK TV has grown from a local broadcast into a national media powerhouse. We provide a platform for stories that matter, analysis that is rigorous, and conversations that challenge the status quo.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-muted/50 p-6 rounded-2xl border border-border/50 hover:border-primary/40 transition-colors">
                <h4 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                  <span className="w-8 h-1 bg-primary rounded-full inline-block" />
                  Our Vision
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  To be the most trusted voice in media, fostering a well-informed and connected society.
                </p>
              </div>

              <div className="bg-muted/50 p-6 rounded-2xl border border-border/50 hover:border-secondary/40 transition-colors">
                <h4 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                  <span className="w-8 h-1 bg-secondary rounded-full inline-block" />
                  Our Mission
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Delivering stories that inform, inspire, and connect communities across the nation.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
