"use client";

import Image from "next/image";

/* Hallmark · macrostructure: Marquee Hero · Theme: Editorial · Differs from last: Custom bespoke */

export default function Hero() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const images = [
    "/images/dtf_press_action_1783329288459.png",
    "/images/sports_team_huddle_1783329315831.png",
    "/images/jersey_sublimation_printer_1783329277881.png",
    "/images/premium_apparel_stack_1783329325535.png",
    "/images/jersey-printing.png",
    "/images/community-wearing-jerseys.png",
    "/images/screen-printing.png"
  ];

  return (
    <section className="relative overflow-hidden bg-white pb-0 border-b border-warm-gray">
      
      {/* 1. Marquee Typography (The Hero IS the statement) */}
      <div className="pt-28 pb-12 md:pt-32 md:pb-16 flex flex-col items-center justify-center">
        <h1 className="font-display text-[17vw] sm:text-[14vw] md:text-[12vw] leading-[0.82] font-black tracking-tighter text-slate-dark text-center uppercase break-words w-full px-4 animate-fade-in-up">
          ONE STOP<br />
          GARMENT<br />
          <span className="text-primary italic pr-2">SOLUTION.</span>
        </h1>
        
        {/* Typographic link CTA (below fold hint) */}
        <div className="mt-10 md:mt-12 group cursor-pointer animate-fade-in-up [animation-delay:200ms]" onClick={() => handleScroll("portofolio")}>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-dark/60 group-hover:text-primary transition-colors flex items-center space-x-2">
            <span>Explore The Work</span>
            <svg className="w-4 h-4 transform group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </span>
        </div>
      </div>

      {/* 2. Below the statement: Continuous Photographic Marquee */}
      <div className="relative w-full overflow-hidden bg-slate-dark py-8 border-t border-slate-dark/10 flex">
        {/* We animate this inner wrapper which contains two identical sets */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          
          {/* First Set */}
          <div className="flex space-x-6 px-3">
            {images.map((img, idx) => (
              <div key={`img1-${idx}`} className="relative h-72 w-80 sm:h-96 sm:w-[28rem] rounded-md overflow-hidden flex-shrink-0 cursor-ew-resize shadow-2xl">
                <Image 
                  src={img} 
                  alt="Vertical Colony Production" 
                  fill 
                  className="object-cover hover:scale-105 transition-transform duration-700" 
                  sizes="(max-w-768px) 320px, 448px"
                />
              </div>
            ))}
          </div>

          {/* Second Set (Duplicate for seamless loop) */}
          <div className="flex space-x-6 px-3">
            {images.map((img, idx) => (
              <div key={`img2-${idx}`} className="relative h-72 w-80 sm:h-96 sm:w-[28rem] rounded-md overflow-hidden flex-shrink-0 cursor-ew-resize shadow-2xl">
                <Image 
                  src={img} 
                  alt="Vertical Colony Production" 
                  fill 
                  className="object-cover hover:scale-105 transition-transform duration-700" 
                  sizes="(max-w-768px) 320px, 448px"
                />
              </div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}

