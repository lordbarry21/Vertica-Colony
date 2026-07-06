"use client";

/* Hallmark · feature: T1 Pull quote w/ marginalia + T4 Numbered stat strip · Theme: Editorial · Differs from last: T2+T3 */

export default function SocialProof() {
  return (
    <section className="bg-white border-b border-border-light">
      
      {/* T4 · Numbered stat strip */}
      <div className="mx-auto max-w-7xl border-b border-border-light">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border-light">
          
          <div className="flex flex-col sm:flex-row items-center sm:items-baseline justify-center sm:justify-start gap-3 py-10 px-8 lg:px-12">
            <span className="font-display text-4xl lg:text-5xl font-black text-slate-dark">10K+</span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-dark/50">Jersey Sublim<br/>Terproduksi</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-baseline justify-center sm:justify-start gap-3 py-10 px-8 lg:px-12">
            <span className="font-display text-4xl lg:text-5xl font-black text-slate-dark">50+</span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-dark/50">Komunitas &<br/>Instansi B2G</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-baseline justify-center sm:justify-start gap-3 py-10 px-8 lg:px-12">
            <span className="font-display text-4xl lg:text-5xl font-black text-slate-dark">100%</span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-dark/50">Presisi QC &<br/>Jahitan</span>
          </div>

        </div>
      </div>

      {/* T1 · Pull quote w/ marginalia */}
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-20 lg:py-28">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
          
          {/* Narrow margin column (Marginalia) */}
          <div className="w-full lg:w-1/4 shrink-0 border-t-2 border-primary pt-6 lg:sticky lg:top-32">
            <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">
              Bukti Kualitas
            </p>
            <p className="font-bold text-slate-dark text-sm mb-1 uppercase">
              Panitia Kejurnas Kab. Tangerang
            </p>
            <p className="text-xs text-slate-dark/60 mb-6">
              Penyelenggara & Mitra Resmi Olahraga
            </p>
            <a href="#" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-slate-dark hover:text-primary transition-colors group">
              Lihat Dokumentasi 
              <span className="ml-2 transform transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Wide column (Quote) */}
          <div className="w-full lg:w-3/4">
            <blockquote className="font-display text-3xl sm:text-4xl lg:text-5xl text-slate-dark uppercase font-black tracking-tight leading-[1.15] text-balance">
              "Sebagai Official Jersey Partner untuk Kejuaraan Nasional, kualitas jahitan dan sublimasi Vertical Colony benar-benar <span className="text-primary italic">memenuhi standar tinggi</span> olahraga ekstrem yang kami butuhkan."
            </blockquote>
          </div>

        </div>
      </div>

    </section>
  );
}

