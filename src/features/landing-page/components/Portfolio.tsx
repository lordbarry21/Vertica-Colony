"use client";

import { useState } from "react";
import Image from "next/image";

/*
  Hallmark · feature: Sticky-scroll Portfolio Gallery
  Theme: Museum Catalog — each piece framed, numbered, archival
*/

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

const categories = [
  { key: "all", label: "Semua Karya" },
  { key: "jersey", label: "Jersey" },
  { key: "sablon", label: "Sablon / DTF" },
  { key: "apparel", label: "Apparel" },
] as const;

export default function Portfolio() {
  const [filter, setFilter] = useState<"all" | "jersey" | "sablon" | "apparel">("all");

  const filteredItems =
    filter === "all" ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="portofolio" className="bg-white py-16 sm:py-24 lg:py-32 border-b border-border-light">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          {/* Sticky Left: Title + Filters */}
          <div className="w-full lg:w-1/3 lg:sticky lg:top-24 h-fit">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-primary" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                Portofolio
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-slate-dark leading-[0.85] mb-6 sm:mb-8">
              Hasil<br />Kerja.
            </h2>

            <p className="text-sm text-slate-dark/60 leading-relaxed max-w-md mb-8 sm:mb-12">
              Dokumentasi produksi nyata di workshop kami. Setiap pesanan dikerjakan
              dengan presisi tinggi dan quality control berlapis.
            </p>

            {/* Category Filters — horizontal scroll on mobile */}
            <nav className="flex lg:flex-col flex-wrap gap-2 lg:gap-0">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setFilter(cat.key)}
                  className={`
                    text-left text-xs font-bold uppercase tracking-widest py-2 px-4 transition-all duration-300 rounded-sm
                    ${
                      filter === cat.key
                        ? "text-primary bg-primary-light font-black border-l-4 border-primary"
                        : "text-slate-dark/60 hover:text-slate-dark hover:bg-warm-gray border-l-4 border-transparent"
                    }
                  `}
                >
                  {cat.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Right: Scrolling Gallery */}
          <div className="w-full lg:w-2/3 flex flex-col gap-12 sm:gap-16 lg:gap-20">
            {filteredItems.map((item, idx) => (
              <PortfolioPiece key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PortfolioPiece({ item, index }: { item: PortfolioItem; index: number }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <article className="group cursor-pointer outline-none" tabIndex={0}>
      {/* Image — large, cinematic, grayscale until hover/focus */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-warm-gray mb-6">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className={`
            object-cover transition-all duration-1000
            ${loaded ? "opacity-100" : "opacity-0"}
            grayscale 
            group-hover:grayscale-0 group-hover:scale-105
            group-focus:grayscale-0 group-focus:scale-105
            group-active:grayscale-0 group-active:scale-105
          `}
          sizes="(max-width: 768px) 100vw, 66vw"
          onLoad={() => setLoaded(true)}
        />
      </div>

      {/* Meta row */}
      <div className="flex items-start justify-between border-t border-slate-dark/10 pt-4">
        <div>
          <h3 className="font-display text-2xl font-black uppercase tracking-tight text-slate-dark group-hover:text-primary group-focus:text-primary group-active:text-primary transition-colors">
            {item.title}
          </h3>
          <div className="flex flex-wrap gap-2 mt-3">
            {item.tags.map((tag, i) => (
              <span
                key={i}
                className="text-[10px] font-bold uppercase tracking-widest text-slate-dark/40"
              >
                {tag}{i < item.tags.length - 1 ? " /" : ""}
              </span>
            ))}
          </div>
        </div>
        <span className="font-mono text-sm text-slate-dark/30">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </article>
  );
}
