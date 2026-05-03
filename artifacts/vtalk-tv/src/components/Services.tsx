import React from "react";
import { motion } from "framer-motion";
import { Radio, Mic2, Briefcase, Video } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import logoSrc from "/logo.png";

const servicesData = [
  {
    title: "Live Broadcasting",
    description: "Real-time news and talk shows broadcast to millions with state-of-the-art studio technology.",
    icon: Radio,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Political Coverage",
    description: "In-depth analysis of political events, policy changes, and exclusive interviews with key personalities.",
    icon: Mic2,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    title: "Brand Partnerships",
    description: "Strategic media sponsorships and advertising solutions tailored for premium corporate brands.",
    icon: Briefcase,
    color: "text-blue-600",
    bgColor: "bg-blue-600/10",
  },
  {
    title: "Event Coverage",
    description: "Professional multi-camera coverage of major national events, conferences, and summits.",
    icon: Video,
    color: "text-indigo-600",
    bgColor: "bg-indigo-600/10",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header with logo on left */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          {/* Logo branding */}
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

          {/* Section title */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:text-right"
          >
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">Our Expertise</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Premium Broadcast Services</h3>
            <p className="text-lg text-muted-foreground max-w-xl md:ml-auto">
              Leveraging cutting-edge technology and journalistic integrity to deliver unparalleled media experiences.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {servicesData.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="group h-full border-border bg-card/50 backdrop-blur-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-x-0 top-0 h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                <CardHeader>
                  <div className={`w-14 h-14 rounded-2xl ${service.bgColor} ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-7 h-7" />
                  </div>
                  <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
