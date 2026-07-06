"use client";

/*
  Hallmark · feature: Testimonial + Stats
  Theme: Editorial Pull Quote × Data Strip
*/

export default function SocialProof() {
  return (
    <section className="bg-white border-b border-border-light">
      {/* Stats Strip */}
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border-light">
          <StatBlock number="10K+" label="Jersey Sublim Terproduksi" />
          <StatBlock number="50+" label="Komunitas & Instansi B2G" />
          <StatBlock number="100%" label="Presisi QC & Jahitan" />
        </div>
      </div>

      {/* Testimonial */}
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16 sm:py-20 lg:py-32">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 lg:gap-24">
          {/* Marginalia */}
          <div className="w-full lg:w-1/4 lg:sticky lg:top-24 h-fit">
            <div className="border-t-2 border-primary pt-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                Testimonial
              </span>
            </div>
            <p className="mt-4 font-bold text-slate-dark text-sm uppercase leading-tight">
              Panitia Kejurnas<br />Kab. Tangerang
            </p>
            <p className="text-xs text-slate-dark/50 mt-1">
              Penyelenggara & Mitra Resmi Olahraga
            </p>
          </div>

          {/* Quote */}
          <div className="w-full lg:w-3/4">
            <blockquote className="font-display text-2xl sm:text-3xl lg:text-5xl text-slate-dark uppercase font-black tracking-tighter leading-[1.2] text-balance">
              "Sebagai Official Jersey Partner untuk Kejuaraan Nasional, kualitas jahitan dan sublimasi Vertical Colony benar-benar{" "}
              <span className="text-primary italic">memenuhi standar tinggi</span> olahraga ekstrem yang kami butuhkan."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatBlock({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex flex-col items-center sm:items-baseline justify-center gap-3 py-12 px-8">
      <span className="font-display text-4xl lg:text-5xl font-black text-slate-dark tracking-tighter">
        {number}
      </span>
      <span className="text-xs font-bold uppercase tracking-widest text-slate-dark/50 text-center sm:text-left">
        {label}
      </span>
    </div>
  );
}
