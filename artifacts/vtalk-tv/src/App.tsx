import React, { useState, useCallback } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import IntroVideo from "@/components/IntroVideo";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Highlights from "@/components/Highlights";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroFinish = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <TooltipProvider>
      {showIntro && <IntroVideo onFinish={handleIntroFinish} />}
      <div
        className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans"
        style={{
          visibility: showIntro ? "hidden" : "visible",
          overflow: showIntro ? "hidden" : undefined,
        }}
      >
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
