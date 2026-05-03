import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoSrc from "/logo.png";

const hashLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Highlights", href: "#highlights" },
];

const afterGalleryLinks = [
  { name: "Contact", href: "#contact" },
];

const isGalleryPage = () => window.location.pathname === "/gallery";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [onGallery, setOnGallery] = useState(isGalleryPage);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("vtalk-theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("vtalk-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("vtalk-theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    const onPop = () => setOnGallery(isGalleryPage());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const allHash = [...hashLinks, ...afterGalleryLinks];
      const sections = allHash.map((l) => l.href.substring(1));
      let current = "";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= 100) current = section;
      }
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigate = (path: string) => {
    if ((window as any).__vtalkNavigate) {
      (window as any).__vtalkNavigate(path);
    } else {
      window.location.href = path;
    }
    setIsMobileMenuOpen(false);
    setOnGallery(path === "/gallery");
  };

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    // If on gallery page, navigate home first then scroll
    if (onGallery) {
      navigate("/");
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) {
          const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }, 200);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const allNavLinks = [...hashLinks, ...afterGalleryLinks];

  const renderDesktopLink = (link: { name: string; href: string }) => {
    const isActive = !onGallery && activeSection === link.href.substring(1);
    return (
      <a
        key={link.name}
        href={link.href}
        onClick={(e) => scrollTo(e, link.href)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 relative ${
          isActive
            ? "text-primary-foreground"
            : "text-foreground hover:text-primary hover:bg-muted"
        }`}
        style={isActive ? { boxShadow: "0 0 12px 3px rgba(29,78,216,0.55), 0 0 24px 6px rgba(29,78,216,0.2)" } : {}}
        data-testid={`link-nav-${link.name.toLowerCase()}`}
      >
        {isActive && (
          <motion.div
            layoutId="activePill"
            className="absolute inset-0 bg-primary rounded-full -z-10"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
        {link.name}
        {isActive && (
          <motion.span
            layoutId="activeUnderline"
            className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 w-4 bg-white/70 rounded-full"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </a>
    );
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-xl shadow-lg border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto px-6 md:px-12 lg:px-20 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="/"
          onClick={(e) => { e.preventDefault(); navigate("/"); }}
          className="flex-shrink-0 flex items-center"
          data-testid="link-logo"
        >
          <img
            src={logoSrc}
            alt="VTalk TV Logo"
            className="h-20 md:h-24 lg:h-28 w-auto object-contain transition-all duration-200 hover:scale-105 hover:opacity-90"
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 bg-card/60 backdrop-blur-md rounded-full p-1 border border-border shadow-sm flex-wrap justify-center">
          {/* Hash links (Home → Highlights) */}
          {hashLinks.map(renderDesktopLink)}

          {/* Guest Gallery — page link */}
          <button
            onClick={() => navigate("/gallery")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 relative ${
              onGallery
                ? "text-primary-foreground"
                : "text-foreground hover:text-primary hover:bg-muted"
            }`}
            style={
              onGallery
                ? { boxShadow: "0 0 12px 3px rgba(29,78,216,0.55), 0 0 24px 6px rgba(29,78,216,0.2)" }
                : {}
            }
            data-testid="link-nav-guest-gallery"
          >
            {onGallery && (
              <motion.div
                layoutId="activePill"
                className="absolute inset-0 bg-primary rounded-full -z-10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            Guest Gallery
            {onGallery && (
              <motion.span
                layoutId="activeUnderline"
                className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 w-4 bg-white/70 rounded-full"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </button>

          {/* Contact */}
          {afterGalleryLinks.map(renderDesktopLink)}
        </div>

        {/* Right: dark toggle + CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setIsDark(!isDark)}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-border bg-card/60 hover:bg-muted text-foreground transition-all duration-200 hover:scale-105"
            data-testid="button-dark-mode-toggle"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <a
            href="https://www.youtube.com/@VtalkTV"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-nav-visit-channel"
          >
            <Button className="rounded-full font-semibold px-6 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200">
              Visit Channel
            </Button>
          </a>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setIsDark(!isDark)}
            className="w-9 h-9 rounded-full flex items-center justify-center border border-border bg-card/60 text-foreground"
            data-testid="button-mobile-dark-toggle"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            className="p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-background/95 backdrop-blur-xl border-b border-border"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {hashLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className={`text-base font-medium px-4 py-3 rounded-xl transition-colors ${
                    !onGallery && activeSection === link.href.substring(1)
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-foreground hover:bg-muted"
                  }`}
                  data-testid={`link-mobile-nav-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </a>
              ))}

              {/* Guest Gallery mobile */}
              <button
                onClick={() => navigate("/gallery")}
                className={`text-left text-base font-medium px-4 py-3 rounded-xl transition-colors ${
                  onGallery
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-foreground hover:bg-muted"
                }`}
                data-testid="link-mobile-nav-guest-gallery"
              >
                Guest Gallery
              </button>

              {afterGalleryLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className={`text-base font-medium px-4 py-3 rounded-xl transition-colors ${
                    !onGallery && activeSection === link.href.substring(1)
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-foreground hover:bg-muted"
                  }`}
                  data-testid={`link-mobile-nav-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </a>
              ))}

              <a
                href="https://www.youtube.com/@VtalkTV"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2"
              >
                <Button className="w-full rounded-full" data-testid="button-mobile-visit-channel">
                  Visit Channel
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
