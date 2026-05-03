import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Highlights from "@/components/Highlights";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

function App() {
  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Highlights />
          <Contact />
        </main>
        <Footer />
      </div>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;
