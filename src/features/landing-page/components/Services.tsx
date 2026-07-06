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
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-slate-dark/80 px-2.5 py-1 rounded-sm inline-block mb-3">
                Mulai Rp 90.000 / Pcs
              </span>
              <h3 className="font-display text-3xl font-bold uppercase text-white mb-2">Jersey Full Printing</h3>
              <p className="text-sm text-white/80 max-w-sm mb-6">
                Spesialis esport & custom sportswear (nama, logo tim, nomor, sponsor) berteknologi sublimasi digital 200°C. Tersedia juga jersey hunt berburu khusus.
              </p>
              <a href="https://wa.me/6282299488829?text=Halo%20Vertical%20Colony,%20saya%20tertarik%20pesan%20Jersey%20Full%20Printing" target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase tracking-widest text-white underline underline-offset-4 hover:text-primary transition-colors">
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
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-dark bg-white px-2 py-0.5 rounded-sm inline-block mb-3">
                  Rp 55K - Rp 60K
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-white">Sablon Multi-Teknik</h3>
              </div>
              <div>
                <p className="text-sm text-white/80 mb-6">
                  Sablon manual plastisol PVC (kurasi 160°C) massal Rp 55.000/pcs (min. selusin). Sablon kaos satuan DTF premium Rp 60.000/pcs.
                </p>
                <a href="https://wa.me/6282299488829?text=Halo%20Vertical%20Colony,%20saya%20tertarik%20dengan%20Sablon%20Multi-Teknik" target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase tracking-widest text-white hover:text-primary transition-colors">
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
              <p className="text-xs text-slate-dark/70 group-hover:text-white/80">Custom Kemeja PDL/PDH, Jaket, Hoodie, dan Sweater presisi bordir komputer.</p>
            </div>
          </article>

          {/* 4. Blank Apparel / Kaos Polos (span-1x1) */}
          <article className="col-span-1 row-span-1 bg-white border border-border-light rounded-sm p-6 flex flex-col justify-center shadow-sm hover:bg-slate-dark hover:text-white group transition-colors duration-300">
            <span className="font-display text-[9px] font-bold uppercase tracking-widest text-primary mb-2">Blank Apparel</span>
            <h3 className="font-display text-lg font-bold uppercase text-slate-dark group-hover:text-white mb-1">Kaos Polos</h3>
            <p className="text-xs text-slate-dark/60 group-hover:text-white/70 mb-3">Cotton Combed 30s Reaktif murni tropical grade.</p>
            <span className="font-mono text-xs font-bold text-slate-dark group-hover:text-white">Rp 33.000 - Rp 34.000</span>
          </article>

          {/* 5. Jasa Makloon (span-2x1) */}
          <article className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 bg-white border border-border-light rounded-sm p-6 flex flex-col justify-center shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="max-w-md">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-warm-gray px-2 py-0.5 rounded-sm inline-block mb-2">
                  Rp 15.000 / Lembar A3/A4
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-slate-dark mb-2">Jasa Makloon (Print & Press)</h3>
                <p className="text-sm text-slate-dark/70">
                  Akselerator brand clothing lokal. Jasa cetak lembaran film DTF siap press tanpa beban inventaris gudang besar.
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
