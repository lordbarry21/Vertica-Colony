"use client";

import { useEffect, useRef, useState } from "react";

/*
  Hallmark · feature: Visual Spec Grid
  Theme: Editorial Feature List — numbered, bold, architectural
  Philosophy: Each capability is a framed statement. Numbered for authority.
*/

interface Feature {
  title: string;
  description: string;
  specs: string;
}

const FEATURES: Feature[] = [
  {
    title: "One-Stop Solution",
    description:
      "Dari penyediaan katun combed reaktif premium, cetak sublimasi digital, penyablonan manual/DTF, jahit konveksi, hingga quality control, diselesaikan terintegrasi satu atap di workshop Tangerang.",
    specs: "In-house production",
  },
  {
    title: "Standar Kejurnas",
    description:
      "Official partner jersey Kejuaraan Nasional Kab. Tangerang. Menggunakan bahan poliester sublimasi berpori ekstra (quick-dry) untuk ketahanan performa tinggi.",
    specs: "Official Partner",
  },
  {
    title: "Fleksibilitas Teknologi",
    description:
      "Menggabungkan seni sablon manual tinta plastisol PVC (proses kurasi suhu 160°C) dengan otomatisasi digital DTF (Direct Transfer Film) bebas Minimum Order Quantity (MOQ).",
    specs: "Hybrid Tech",
  },
  {
    title: "Proteksi Legal HKI",
    description:
      "Merek VERTICAL COLONY terdaftar resmi di DJKI Kemenkumham RI (No. Permohonan DID2021073370) Kelas 25 (Apparel) & Kelas 40 (Jasa Maklon/Cetak), menjamin orisinalitas vendor.",
    specs: "DJKI Registered",
  },
  {
    title: "Brand Accelerator",
    description:
      "Memfasilitasi clothing brand lokal rintisan dengan penyediaan bahan setengah jadi seperti lembaran film DTF A3/A4 dan jasa maklon jahit potong berbiaya efisien.",
    specs: "Wholesale Support",
  },
];

export default function Kelebihan() {
  return (
    <section id="kelebihan" className="bg-white py-16 sm:py-24 lg:py-32 border-b border-border-light">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        {/* Header */}
        <header className="mb-12 sm:mb-16 lg:mb-24">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-primary" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
              Keunggulan
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-slate-dark leading-[0.85]">
            Workshop<br />Specifications.
          </h2>
        </header>

        {/* Feature Grid — Two Column Visual */}
        <div className="flex flex-col">
          {FEATURES.map((feat, idx) => (
            <FeatureBlock key={idx} feature={feat} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureBlock({
  feature,
  index,
}: {
  feature: Feature;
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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`
        group flex flex-col lg:flex-row gap-6 lg:gap-16 py-8 sm:py-10 lg:py-16
        border-b border-slate-dark/10
        transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Left: Number + Spec Badge */}
      <div className="flex items-start gap-4 lg:gap-6 lg:w-1/3">
        <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-slate-dark/10 group-hover:text-primary/20 transition-colors duration-500">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="pt-1">
          <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold uppercase tracking-tight text-slate-dark mb-3">
            {feature.title}
          </h3>
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/5 px-3 py-1">
            {feature.specs}
          </span>
        </div>
      </div>

      {/* Right: Description */}
      <div className="flex-1 lg:pt-2">
        <p className="text-sm text-slate-dark/70 leading-relaxed max-w-xl">
          {feature.description}
        </p>
      </div>
    </div>
  );
}
