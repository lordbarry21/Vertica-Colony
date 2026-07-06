"use client";

import { useState } from "react";
import Image from "next/image";

/* Hallmark · feature: F2 Sticky scroll stack · Theme: Editorial · Differs from last: F3 Tabular */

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
    <section id="portofolio" className="bg-white py-24 lg:py-32 border-b border-border-light relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 flex flex-col lg:flex-row gap-16 lg:gap-24 relative">
        
        {/* Left: Sticky Header & Filters */}
        <div className="w-full lg:w-1/3 lg:sticky lg:top-32 h-fit">
          <div className="inline-flex items-center space-x-2 mb-6">
            <span className="h-px w-8 bg-primary"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
              Katalog Portofolio
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-dark mb-6">
            Hasil Kerja <br className="hidden lg:block"/> Terbaru.
          </h2>
          <p className="text-sm text-slate-dark/70 mb-12">
            Dokumentasi produksi nyata di workshop kami. Menjamin hasil yang presisi dan berkualitas tinggi untuk setiap pesanan.
          </p>

          <div className="flex flex-row lg:flex-col flex-wrap lg:flex-nowrap gap-4">
            {(["all", "jersey", "sablon", "apparel"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-left text-xs font-bold uppercase tracking-widest transition-colors ${
                  filter === cat
                    ? "text-primary underline underline-offset-8 decoration-2 decoration-primary"
                    : "text-slate-dark/40 hover:text-slate-dark"
                }`}
              >
                {cat === "all" ? "Semua Kategori" : cat === "sablon" ? "Sablon / DTF" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Scrolling Stack */}
        <div className="w-full lg:w-2/3 flex flex-col gap-12 lg:gap-20">
          {filteredItems.map((item, idx) => (
            <article 
              key={item.id} 
              className="group flex flex-col gap-6"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] sm:aspect-video bg-warm-gray overflow-hidden border border-border-light">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  sizes="(max-w-7xl) 100vw, 66vw"
                />
              </div>

              {/* Meta data below image */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border-light pb-4">
                <div>
                  <h3 className="font-display text-2xl font-black uppercase text-slate-dark group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex gap-2 mt-2">
                    {item.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] font-bold uppercase tracking-widest text-slate-dark/50">
                        {tag}{i < item.tags.length - 1 ? " /" : ""}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 sm:mt-0 font-mono text-sm text-slate-dark/30 group-hover:text-primary transition-colors">
                  0{idx + 1}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
