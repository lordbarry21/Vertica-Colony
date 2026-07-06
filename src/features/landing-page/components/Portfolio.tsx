"use client";

import { useState } from "react";
import Image from "next/image";

interface PortfolioItem {
  id: string;
  title: string;
  category: "jersey" | "sablon" | "apparel";
  image: string;
  tags: string[];
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "port-1",
    title: "Jersey Custom Soccer Neon Edition",
    category: "jersey",
    image: "/images/jersey-custom-design.png",
    tags: ["Jersey", "Sublimation", "Sports"],
  },
  {
    id: "port-2",
    title: "Premium Basketball Jersey Mockup",
    category: "jersey",
    image: "/images/jersey-basketball-mockup.png",
    tags: ["Jersey", "Basketball", "Premium"],
  },
  {
    id: "port-3",
    title: "Kaos Komunitas Olahraga Lapangan",
    category: "jersey",
    image: "/images/community-wearing-jerseys.png",
    tags: ["Jersey", "Community", "Sportswear"],
  },
  {
    id: "port-4",
    title: "Proses Heat Press Sablon DTF",
    category: "sablon",
    image: "/images/dtf-transfer-process.png",
    tags: ["DTF", "Sablon", "Heat Press"],
  },
  {
    id: "port-5",
    title: "Mesin Pengering Sablon Manual Plastisol",
    category: "sablon",
    image: "/images/screen-printing-dryer.png",
    tags: ["Manual", "Plastisol", "Dryer"],
  },
  {
    id: "port-6",
    title: "Tumpukan Kaos dan Hoodie Custom Premium",
    category: "apparel",
    image: "/images/apparel-stack.png",
    tags: ["Apparel", "Kaos", "Hoodie"],
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState<"all" | "jersey" | "sablon" | "apparel">("all");

  const filteredItems = filter === "all" 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="portofolio" className="bg-white py-20 lg:py-28 border-b border-warm-gray">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 lg:mb-16">
          <div className="max-w-xl">
            <div className="inline-flex items-center space-x-2 mb-3">
              <span className="h-px w-8 bg-primary"></span>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Katalog Portofolio
              </span>
            </div>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-slate-dark sm:text-5xl">
              Hasil Kerja Terbaru
            </h2>
            <p className="mt-4 text-base text-slate-dark/70">
              Dokumentasi produksi nyata di workshop kami. Menjamin hasil yang presisi dan berkualitas tinggi untuk setiap pesanan.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 mt-8 md:mt-0 border-b border-warm-gray md:border-none pb-4 md:pb-0">
            {(["all", "jersey", "sablon", "apparel"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`btn-press px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 border cursor-pointer rounded-sm ${
                  filter === cat
                    ? "bg-slate-dark text-white border-slate-dark"
                    : "bg-transparent text-slate-dark/70 border-slate-dark/10 hover:bg-warm-gray hover:text-slate-dark"
                }`}
              >
                {cat === "all" ? "Semua" : cat === "sablon" ? "Sablon / DTF" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              className="group relative h-96 w-full overflow-hidden bg-warm-gray border border-border-light rounded-sm shadow-sm"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-w-7xl) 100vw, (max-w-5xl) 50vw, 33vw"
              />
              
              {/* Overlapping Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-dark/95 via-slate-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 lg:p-8">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] font-bold uppercase tracking-wider bg-primary text-white px-2 py-0.5 rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase text-white leading-tight">
                    {item.title}
                  </h3>
                  <a
                    href={`https://wa.me/6281234567890?text=Halo%20Vertical%20Colony,%20saya%20tertarik%20dengan%20produk%20portofolio%20${encodeURIComponent(item.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-semibold text-white hover:text-primary transition-colors mt-2"
                  >
                    Tanya Detail Produk
                    <svg className="h-4 w-4 ml-1.5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
