"use client";

import { useEffect, useState } from "react";

/*
  Hallmark · nav: Edge-aligned minimal with mobile drawer
  Theme: Swiss Editorial — clean on desktop, functional drawer on mobile
*/

const navLinks = [
  { label: "Layanan", href: "#layanan" },
  { label: "Portofolio", href: "#portofolio" },
  { label: "Keunggulan", href: "#kelebihan" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 640) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNavClick = (href: string) => {
    setOpen(false);
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 z-50 w-full transition-all duration-500 ${
          scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="flex h-20 items-center justify-between px-6 lg:px-12">
          {/* Wordmark */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-display text-2xl font-black tracking-tight text-slate-dark transition-opacity hover:opacity-70"
          >
            VERTICAL<span className="text-primary">COLONY.</span>
          </button>

          {/* Desktop CTA */}
          <a
            href="https://wa.me/6282299488829?text=Halo%20Vertical%20Colony,%20saya%20ingin%20tanya%20mengenai%20custom%20jersey/clothing"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold uppercase tracking-widest border-2 border-slate-dark rounded-sm transition-all duration-300 hover:bg-slate-dark hover:text-white"
          >
            Hubungi Kami
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="sm:hidden flex flex-col justify-center items-center w-10 h-10 relative"
            aria-label="Toggle menu"
          >
            <span
              className={`absolute w-5 h-0.5 bg-slate-dark transition-all duration-300 ${
                open ? "rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute w-5 h-0.5 bg-slate-dark transition-all duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute w-5 h-0.5 bg-slate-dark transition-all duration-300 ${
                open ? "-rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-white transition-opacity duration-300 sm:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full px-6 pt-20">
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="font-display text-3xl font-black uppercase tracking-tight text-slate-dark hover:text-primary transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <a
            href="https://wa.me/6282299488829?text=Halo%20Vertical%20Colony"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 px-8 py-4 bg-slate-dark text-white text-sm font-bold uppercase tracking-widest rounded-sm"
            onClick={() => setOpen(false)}
          >
            Hubungi Kami
          </a>
        </div>
      </div>
    </>
  );
}
