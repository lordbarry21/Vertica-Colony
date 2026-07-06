"use client";

import Image from "next/image";

/* Hallmark · feature: F1 Bento grid · Theme: Editorial · Differs from last: N9 Nav */

export default function Services() {
  return (
    <section id="layanan" className="bg-warm-gray py-24 px-6 lg:px-12 border-b border-warm-gray">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <header className="mb-12">
          <div className="inline-flex items-center space-x-2 mb-3">
            <span className="h-px w-8 bg-primary"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Layanan Konveksi & Sablon
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-black uppercase text-slate-dark leading-none">
            Production <br className="hidden sm:block" /> Capabilities.
          </h2>
        </header>

        {/* F1 Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[280px]">
          
          {/* 1. Jersey Full Printing (span-2x2) */}
          <article className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 bg-white border border-border-light rounded-sm overflow-hidden relative group flex flex-col justify-end p-8 shadow-sm hover:shadow-xl transition-all duration-500">
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/service_jersey_print_1783329616653.png"
                alt="Jersey Full Printing"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            </div>
            <div className="relative z-10">
              <h3 className="font-display text-3xl font-bold uppercase text-white mb-2">Jersey Full Printing</h3>
              <p className="text-sm text-white/80 max-w-sm mb-6">
                Layanan unggulan spesialis custom sportswear. Menggunakan teknik print & press berteknologi tinggi untuk warna tajam anti-luntur standar Kejurnas.
              </p>
              <a href="https://wa.me/6282299488829?text=Halo" target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase tracking-widest text-white underline underline-offset-4 hover:text-primary transition-colors">
                Pesan Sekarang →
              </a>
            </div>
          </article>

          {/* 2. Sablon Multi-Teknik (span-1x2) */}
          <article className="col-span-1 lg:col-span-1 row-span-2 bg-slate-dark border border-slate-dark rounded-sm overflow-hidden relative group flex flex-col p-6 shadow-sm hover:shadow-xl transition-all duration-500">
            <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-60 transition-opacity duration-500">
              <Image
                src="/images/service_sablon_1783329627374.png"
                alt="Sablon Multi-Teknik"
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <h3 className="font-display text-2xl font-bold uppercase text-white">Sablon Multi-Teknik</h3>
              <div>
                <p className="text-sm text-white/80 mb-6">
                  DTF presisi full color & Plastisol manual awet khas distro.
                </p>
                <a href="https://wa.me/6282299488829?text=Halo" target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase tracking-widest text-white hover:text-primary transition-colors">
                  Detail →
                </a>
              </div>
            </div>
          </article>

          {/* 3. Konveksi (span-1x1) */}
          <article className="col-span-1 row-span-1 bg-white border border-border-light rounded-sm overflow-hidden relative group p-6 shadow-sm hover:shadow-xl transition-all duration-500">
            <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-100 transition-opacity duration-500">
              <Image
                src="/images/service_konveksi_1783329637413.png"
                alt="Konveksi"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors duration-500"></div>
            </div>
            <div className="relative z-10 flex flex-col h-full justify-center group-hover:text-white transition-colors duration-500">
              <h3 className="font-display text-xl font-bold uppercase text-slate-dark group-hover:text-white mb-2">Konveksi Apparel</h3>
              <p className="text-xs text-slate-dark/70 group-hover:text-white/80">Kemeja, Jaket, Hoodie, Sweater dengan jahitan standar distro.</p>
            </div>
          </article>

          {/* 4. Stat Block (span-1x1) */}
          <article className="col-span-1 row-span-1 bg-primary border border-primary rounded-sm p-6 flex flex-col justify-center items-center text-center shadow-sm">
            <span className="font-display text-5xl font-black text-white">B2B</span>
            <span className="text-xs font-bold uppercase tracking-widest text-white/90 mt-2">Trusted Vendor</span>
          </article>

          {/* 5. Jasa Makloon (span-2x1) */}
          <article className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 bg-white border border-border-light rounded-sm p-6 flex flex-col justify-center shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="max-w-md">
                <h3 className="font-display text-2xl font-bold uppercase text-slate-dark mb-2">Jasa Makloon (Print & Press)</h3>
                <p className="text-sm text-slate-dark/70">
                  Bertindak sebagai Brand Accelerator bagi clothing brand lokal tanpa fasilitas produksi mandiri. White-label production untuk B2B.
                </p>
              </div>
              <div className="hidden sm:block h-24 w-24 relative rounded-full overflow-hidden border border-border-light grayscale">
                <Image src="/images/polyflex-cutting.png" alt="Makloon" fill className="object-cover" />
              </div>
            </div>
          </article>

          {/* 6. Text Quote (span-2x1) */}
          <article className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 border border-border-light rounded-sm p-8 flex items-center justify-center bg-white">
            <p className="font-display text-2xl lg:text-3xl font-medium text-slate-dark text-center uppercase tracking-tight leading-tight">
              "Kualitas apparel premium untuk <span className="text-primary italic">komunitas</span>, brand, dan instansi Anda."
            </p>
          </article>

        </div>
      </div>
    </section>
  );
}
