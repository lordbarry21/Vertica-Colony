"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/*
  Hallmark · feature: Asymmetric Bento Grid
  Theme: Swiss Editorial Minimalism
  Philosophy: Each card is a framed photograph. Hover reveals depth.
*/

const services = [
  {
    id: "jersey-full-printing",
    title: "Jersey Full Printing",
    subtitle: "Spesialis esport & custom sportswear",
    price: "Mulai Rp 90.000 / Pcs",
    description:
      "Sublimasi digital 200°C untuk nama, logo tim, nomor, sponsor. Tersedia juga jersey hunt berburu khusus.",
    image: "/images/service_jersey_print_1783329616653.png",
    colSpan: "md:col-span-2 lg:col-span-2",
    rowSpan: "row-span-2",
    theme: "dark",
    cta: "https://wa.me/6282299488829?text=Halo%20Vertical%20Colony,%20saya%20tertarik%20pesan%20Jersey%20Full%20Printing",
  },
  {
    id: "sablon-multi-teknik",
    title: "Sablon Multi-Teknik",
    subtitle: "Manual plastisol + DTF premium",
    price: "Rp 55K - Rp 60K",
    description:
      "Sablon manual plastisol PVC (kurasi 160°C) massal Rp 55.000/pcs. Sablon kaos satuan DTF premium Rp 60.000/pcs.",
    image: "/images/service_sablon_1783329627374.png",
    colSpan: "lg:col-span-1",
    rowSpan: "row-span-2",
    theme: "dark",
    cta: "https://wa.me/6282299488829?text=Halo%20Vertical%20Colony,%20saya%20tertarik%20dengan%20Sablon%20Multi-Teknik",
  },
  {
    id: "konveksi",
    title: "Konveksi Apparel",
    subtitle: "PDL, Jaket, Hoodie, Sweater",
    price: null,
    description:
      "Custom Kemeja PDL/PDH, Jaket, Hoodie, dan Sweater presisi bordir komputer.",
    image: "/images/service_konveksi_1783329637413.png",
    colSpan: "",
    rowSpan: "row-span-1",
    theme: "light",
    cta: null,
  },
  {
    id: "blank-apparel",
    title: "Kaos Polos",
    subtitle: "Cotton Combed 30s Reaktif",
    price: "Rp 33.000 - Rp 34.000",
    description: "Cotton Combed 30s Reaktif murni tropical grade.",
    image: null,
    colSpan: "",
    rowSpan: "row-span-1",
    theme: "light",
    cta: null,
  },
  {
    id: "jasa-makloon",
    title: "Jasa Makloon",
    subtitle: "Print & Press DTF",
    price: "Rp 15.000 / Lembar A3/A4",
    description:
      "Akselerator brand clothing lokal. Jasa cetak lembaran film DTF siap press tanpa beban inventaris.",
    image: "/images/polyflex-cutting.png",
    colSpan: "md:col-span-2 lg:col-span-2",
    rowSpan: "row-span-1",
    theme: "light",
    cta: null,
  },
];

export default function Services() {
  return (
    <section id="layanan" className="bg-white py-16 sm:py-24 lg:py-32 border-b border-border-light">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section Header */}
        <header className="mb-12 sm:mb-16 lg:mb-24">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-primary" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
              Layanan
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-slate-dark leading-[0.85]">
            Production<br />Capabilities.
          </h2>
        </header>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(200px,auto)] sm:auto-rows-[240px] md:auto-rows-[280px]">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const isDark = service.theme === "dark";

  return (
    <article
      ref={ref}
      className={`
        relative overflow-hidden border transition-all duration-700
        ${service.colSpan} ${service.rowSpan}
        ${isDark ? "bg-slate-dark border-slate-dark" : "bg-white border-border-light"}
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Image background */}
      {service.image && (
        <div className="absolute inset-0">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className={`object-cover transition-transform duration-1000 group-hover:scale-105 ${
              isDark ? "opacity-50 grayscale group-hover:grayscale-0" : "opacity-15"
            }`}
          />
          {isDark && (
            <div className="absolute inset-0 bg-gradient-to-t from-slate-dark via-slate-dark/60 to-transparent" />
          )}
          {!isDark && (
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
          )}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6 lg:p-8">
        {service.price && (
          <span
            className={`inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 mb-4 w-fit ${
              isDark
                ? "bg-white/10 text-white backdrop-blur-sm"
                : "bg-slate-dark/5 text-primary"
            }`}
          >
            {service.price}
          </span>
        )}

        <h3
          className={`font-display text-2xl lg:text-3xl font-black uppercase tracking-tight mb-2 ${
            isDark ? "text-white" : "text-slate-dark"
          }`}
        >
          {service.title}
        </h3>

        <p
          className={`text-sm leading-relaxed max-w-sm ${
            isDark ? "text-white/70" : "text-slate-dark/60"
          }`}
        >
          {service.description}
        </p>

        {service.cta && (
          <a
            href={service.cta}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors ${
              isDark
                ? "text-white hover:text-primary"
                : "text-slate-dark hover:text-primary"
            }`}
          >
            Pesan Sekarang
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        )}
      </div>

      {/* Hover border accent */}
      <div
        className={`absolute inset-0 border-2 transition-opacity duration-300 pointer-events-none ${
          isDark ? "border-white/0 hover:border-white/20" : "border-primary/0 hover:border-primary/20"
        }`}
      />
    </article>
  );
}
