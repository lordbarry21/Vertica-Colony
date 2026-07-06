"use client";

import Image from "next/image";

export default function Hero() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-white py-12 md:py-20 lg:py-24 border-b border-warm-gray">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
          
          {/* Hero Left Content */}
          <div className="flex flex-col justify-center space-y-8 text-left z-10">
            <div className="inline-flex items-center space-x-2">
              <span className="h-px w-8 bg-primary"></span>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Tangerang Premium Konveksi & Sablon
              </span>
            </div>
            
            <h1 className="font-display text-5xl font-extrabold leading-none tracking-tight text-slate-dark sm:text-6xl md:text-7xl uppercase">
              Premium Custom <br />
              <span className="text-primary">Clothing & Printing</span>
            </h1>
            
            <p className="max-w-lg text-base text-slate-dark/70 sm:text-lg leading-relaxed">
              Konveksi dan sablon spesialis Jersey Full Printing, DTF, Sablon Manual, dan Cutting Polyflex. Menghadirkan kualitas apparel premium standar sportswear global untuk komunitas, brand, dan perusahaan Anda.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/6281234567890?text=Halo%20Vertical%20Colony,%20saya%20ingin%20tanya%20mengenai%20custom%20jersey/clothing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press flex h-14 items-center justify-center rounded-sm bg-primary px-8 text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-primary-hover shadow-lg"
              >
                Hubungi WhatsApp
              </a>
              <button
                onClick={() => handleScroll("portofolio")}
                className="btn-press flex h-14 items-center justify-center rounded-sm border border-slate-dark/20 bg-transparent px-8 text-sm font-bold uppercase tracking-wider text-slate-dark transition-all hover:bg-warm-gray cursor-pointer"
              >
                Lihat Portofolio
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-warm-gray">
              <div>
                <p className="font-display text-3xl font-bold text-slate-dark">100%</p>
                <p className="text-xs text-slate-dark/60 uppercase tracking-wider mt-1">Premium Quality</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-slate-dark">5000+</p>
                <p className="text-xs text-slate-dark/60 uppercase tracking-wider mt-1">Produk Selesai</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-slate-dark">Tangerang</p>
                <p className="text-xs text-slate-dark/60 uppercase tracking-wider mt-1">Workshop Fisik</p>
              </div>
            </div>
          </div>

          {/* Hero Right Media / Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative h-[400px] w-full max-w-[450px] overflow-hidden rounded-sm bg-warm-gray sm:h-[500px] shadow-2xl transition-transform duration-700 hover:scale-[1.02]">
              <Image
                src="/images/jersey-custom-design.png"
                alt="Premium Custom Jersey Design by Vertical Colony"
                fill
                priority
                className="object-cover"
                sizes="(max-w-7xl) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
              
              {/* Overlapping floating card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white p-4 shadow-xl border-l-4 border-primary">
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary">Jersey Full Printing</p>
                <h3 className="font-display text-lg font-bold text-slate-dark uppercase mt-0.5">Dry-Fit Premium Material</h3>
                <p className="text-xs text-slate-dark/60 mt-1">Nyaman, cepat menyerap keringat, warna tajam anti luntur.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
