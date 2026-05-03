import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary rounded-full blur-2xl opacity-20 -z-10 transform scale-110"></div>
              <div className="w-64 h-64 md:w-96 md:h-96 rounded-full border-8 border-background shadow-2xl overflow-hidden relative z-10 ring-4 ring-primary/20">
                <img
                  src="/ceo-portrait.png"
                  alt="VTALK TV Leadership"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop";
                  }}
                />
              </div>
              
              <motion.div 
                className="absolute -bottom-6 -right-6 bg-background rounded-2xl p-4 shadow-xl border border-border"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="text-3xl font-bold text-primary">10+</div>
                <div className="text-sm font-medium text-muted-foreground">Years in Media</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div>
              <h2 className="text-sm font-bold text-secondary tracking-widest uppercase mb-2">About Us</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Real Voices. Real Stories.</h3>
              <p className="text-lg text-muted-foreground mb-4">
                Founded with the belief that journalism should empower and unite, VTALK TV has grown from a local broadcast into a national media powerhouse. We provide a platform for stories that matter, analysis that is rigorous, and conversations that challenge the status quo.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8 mt-4">
              <div className="bg-muted/50 p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-colors">
                <h4 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                  <span className="w-8 h-1 bg-primary rounded-full inline-block"></span>
                  Our Vision
                </h4>
                <p className="text-muted-foreground">
                  To be the most trusted voice in media, fostering a well-informed and connected society.
                </p>
              </div>

              <div className="bg-muted/50 p-6 rounded-2xl border border-border/50 hover:border-secondary/30 transition-colors">
                <h4 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                  <span className="w-8 h-1 bg-secondary rounded-full inline-block"></span>
                  Our Mission
                </h4>
                <p className="text-muted-foreground">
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
