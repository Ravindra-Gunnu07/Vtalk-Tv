import React, { useState, useCallback, useEffect } from "react";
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
import GuestGallery from "@/components/GuestGallery";
import Particles from "@/components/Particles";

function getPage() {
  return window.location.pathname === "/gallery" ? "gallery" : "home";
}

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [page, setPage] = useState<"home" | "gallery">(getPage);

  // On initial load / reload → always start at top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  // Listen to popstate (browser back/forward)
  useEffect(() => {
    const onPop = () => {
      setPage(getPage());
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Expose navigate helper for Navbar to call
  (window as any).__vtalkNavigate = (path: string) => {
    window.history.pushState({}, "", path);
    setPage(getPage());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleIntroFinish = useCallback(() => {
    setShowIntro(false);
  }, []);

  // Gallery page — no intro, no inner sections
  if (page === "gallery") {
    return (
      <TooltipProvider>
        <Particles />
        <GuestGallery />
        <Toaster />
      </TooltipProvider>
    );
  }

  // Main home page
  return (
    <TooltipProvider>
      <Particles />
      {showIntro && <IntroVideo onFinish={handleIntroFinish} />}
      <div
        className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans relative z-10"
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
