"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";

/*
  Hallmark · macrostructure: Immersive Cinematic Hero
  Theme: Swiss Editorial Minimalism × Depth
  Philosophy: One bold move, executed perfectly. Not 10 effects — one signature.
*/

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number>();

  // Throttled mouse tracking (only for subtle spotlight effect)
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
      rafRef.current = undefined;
    });
  }, []);

  useEffect(() => {
    setMounted(true);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleMouseMove]);

  // Auto-advance hero image slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const heroImages = [
    "/images/dtf_press_action_1783329288459.png",
    "/images/sports_team_huddle_1783329315831.png",
    "/images/jersey_sublimation_printer_1783329277881.png",
  ];

  return (
    <section ref={containerRef} className="relative min-h-screen overflow-hidden bg-white">
      {/* ===== Full-bleed Hero Image with Ken Burns Effect ===== */}
      <div className="absolute inset-0">
        {heroImages.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
              i === activeSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={src}
              alt="Vertical Colony"
              fill
              className={`object-cover ${
                i === activeSlide ? "animate-ken-burns" : ""
              }`}
              priority={i === 0}
              quality={90}
            />
            {/* Gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
          </div>
        ))}
      </div>

      {/* ===== Subtle Spotlight Effect (mouse-follow glow) ===== */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(229, 57, 53, 0.06) 0%, transparent 40%)`,
          opacity: mounted ? 1 : 0,
        }}
      />

      {/* ===== Content ===== */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-20">

        {/* Pre-header */}
        <div
          className={`mb-8 transition-all duration-1000 delay-200 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-slate-dark/50">
            <span className="w-8 h-px bg-primary" />
            Est. Tangerang
          </span>
        </div>

        {/* Main headline — massive, tight, confident */}
        <h1 className="relative max-w-5xl">
          <span
            className={`block font-display text-[18vw] sm:text-[14vw] md:text-[11vw] lg:text-[10vw] leading-[0.78] font-black tracking-tighter text-slate-dark uppercase transition-all duration-1000 delay-300 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            One Stop
          </span>
          <span
            className={`block font-display text-[18vw] sm:text-[14vw] md:text-[11vw] lg:text-[10vw] leading-[0.78] font-black tracking-tighter text-slate-dark uppercase transition-all duration-1000 delay-400 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Garment
          </span>
          <span
            className={`block font-display text-[18vw] sm:text-[14vw] md:text-[11vw] lg:text-[10vw] leading-[0.78] font-black tracking-tighter uppercase transition-all duration-1000 delay-500 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-primary italic">Solution</span>
            <span className="text-slate-dark">.</span>
          </span>
        </h1>

        {/* Subhead */}
        <p
          className={`mt-8 max-w-md text-sm md:text-base text-slate-dark/60 leading-relaxed transition-all duration-1000 delay-600 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Premium custom clothing & printing. From DTF to full sublimation —
          we craft jerseys, apparel, and teamwear that stand out.
        </p>

        {/* CTA */}
        <div
          className={`mt-12 flex flex-wrap gap-4 transition-all duration-1000 delay-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button
            onClick={() => handleScrollTo("portofolio")}
            className="group relative px-8 py-4 bg-slate-dark text-white rounded-none overflow-hidden transition-all duration-300 hover:bg-primary"
          >
            <span className="relative z-10 text-sm font-bold uppercase tracking-widest flex items-center gap-3">
              View Portfolio
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </button>

          <button
            onClick={() => handleScrollTo("services")}
            className="px-8 py-4 border border-slate-dark/20 rounded-none text-sm font-bold uppercase tracking-widest text-slate-dark transition-all duration-300 hover:border-primary hover:text-primary hover:bg-primary/5"
          >
            Services
          </button>
        </div>

        {/* Scroll prompt */}
        <div
          className={`absolute bottom-8 left-6 md:left-12 flex items-center gap-4 transition-all duration-1000 delay-1000 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-dark/40">
            Scroll
          </span>
          <div className="w-16 h-px bg-slate-dark/20 relative overflow-hidden">
            <div className="absolute left-0 top-0 h-full w-4 bg-primary animate-scroll-line" />
          </div>
        </div>
      </div>

      {/* ===== Image counter / navigation dots ===== */}
      <div className="absolute bottom-8 right-6 md:right-12 flex gap-2 z-20">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveSlide(i)}
            className={`w-2 h-2 rounded-full transition-all duration-500 ${
              i === activeSlide
                ? "bg-primary w-6"
                : "bg-slate-dark/20 hover:bg-slate-dark/40"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
