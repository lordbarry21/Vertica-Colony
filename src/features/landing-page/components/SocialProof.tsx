"use client";

/* Hallmark · feature: T2 Logo wall hairline + T3 Single huge quote · Theme: Editorial · Differs from last: F1 Bento */

const LOGOS = [
  "KEJURNAS",
  "B2G PARTNER",
  "ACCELERATOR",
  "KANDANK IWAK",
  "PEMDA",
  "KOMUNITAS"
];

export default function SocialProof() {
  return (
    <section className="bg-white">
      
      {/* T2 · Logo wall hairline */}
      <div className="w-full border-b border-border-light overflow-hidden flex flex-wrap lg:flex-nowrap divide-x-0 lg:divide-x divide-y lg:divide-y-0 divide-border-light">
        <div className="w-full lg:w-auto flex-shrink-0 flex items-center justify-center py-6 lg:py-10 px-8 bg-warm-gray">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-dark/50">Trusted By</span>
        </div>
        
        {LOGOS.map((logo, idx) => (
          <div 
            key={idx} 
            className="flex-1 min-w-[50%] sm:min-w-[33%] lg:min-w-0 py-8 lg:py-10 px-6 flex items-center justify-center transition-colors hover:bg-warm-gray group cursor-default"
          >
            <span className="font-display text-sm sm:text-base font-black tracking-[0.2em] text-slate-dark/30 uppercase group-hover:text-slate-dark transition-colors duration-300">
              {logo}
            </span>
          </div>
        ))}
      </div>

      {/* T3 · Single huge quote */}
      <div className="py-24 lg:py-40 px-6 lg:px-12 flex flex-col items-center justify-center text-center mx-auto max-w-6xl">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-slate-dark uppercase leading-[1.1] font-black tracking-tight">
          "Sebagai Official Jersey Partner untuk Kejuaraan Nasional, kualitas jahitan dan sublimasi Vertical Colony benar-benar <span className="text-primary italic">memenuhi standar tinggi</span> olahraga ekstrem."
        </h2>
        
        <div className="mt-16 flex flex-col items-center">
          <span className="h-12 w-px bg-primary mb-8"></span>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-dark">
            Panitia Kejurnas Kab. Tangerang
          </p>
          <p className="text-[10px] uppercase tracking-widest text-slate-dark/50 mt-2">
            Penyelenggara & Mitra Resmi
          </p>
        </div>
      </div>

    </section>
  );
}

