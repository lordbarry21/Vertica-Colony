"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-warm-gray bg-white/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo / Brand Name */}
          <div className="flex-shrink-0">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="font-display text-2xl font-bold tracking-tight text-slate-dark transition-opacity hover:opacity-80"
            >
              VERTICAL<span className="text-primary">COLONY.</span>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {["layanan", "portofolio", "kelebihan", "lokasi"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleScroll(tab)}
                  className="text-sm font-medium tracking-wide text-slate-dark/70 uppercase transition-colors hover:text-primary cursor-pointer"
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <a
              href="https://wa.me/6281234567890?text=Halo%20Vertical%20Colony,%20saya%20ingin%20tanya%20mengenai%20custom%20jersey/clothing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center justify-center rounded-sm bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-primary-hover shadow-sm"
            >
              Pesan Sekarang
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-dark hover:text-primary focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-warm-gray px-4 pt-2 pb-6 space-y-4">
          {["layanan", "portofolio", "kelebihan", "lokasi"].map((tab) => (
            <button
              key={tab}
              onClick={() => handleScroll(tab)}
              className="block w-full text-left py-2 text-base font-semibold tracking-wider text-slate-dark/80 uppercase hover:text-primary border-b border-warm-gray/50 pb-2 cursor-pointer"
            >
              {tab}
            </button>
          ))}
          <a
            href="https://wa.me/6281234567890?text=Halo%20Vertical%20Colony,%20saya%20ingin%20tanya%20mengenai%20custom%20jersey/clothing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press flex w-full items-center justify-center rounded-sm bg-primary py-3 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-primary-hover shadow-sm"
          >
            Pesan Sekarang
          </a>
        </div>
      )}
    </nav>
  );
}
