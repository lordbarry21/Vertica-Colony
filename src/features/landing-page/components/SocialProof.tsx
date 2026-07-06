"use client";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Jersey futsal pesanan tim kami selesai lebih cepat dari estimasi. Warnanya tajam, bahannya adem banget buat lari, jahitan rapi. Temen-temen komunitas puas semua!",
    author: "Rian Hidayat",
    role: "Kapten",
    company: "Tangerang United FC",
  },
  {
    quote: "Pesan hoodie custom untuk seragam kantor 150 pcs, semua ukuran pas dan kualitas sablon plastisolnya tebal tapi tidak kaku. Komunikasi dengan admin sangat responsif.",
    author: "Sarah Amalia",
    role: "HR Manager",
    company: "PT Solusi Sukses Abadi",
  },
  {
    quote: "Sudah setahun lebih kerja sama sablon kaos untuk brand clothing lokal saya. Hasil sablon DTF dari Vertical Colony konsisten bagus dan tidak gampang retak setelah dicuci berkali-kali.",
    author: "Budi Santoso",
    role: "Founder",
    company: "Apex Apparel Co.",
  },
];

const LOGOS = [
  "RUNNERS.ID",
  "TGR FUTSAL",
  "APEX CLOTHING",
  "PT INDO JAYA",
  "UNIV. BANTEN",
  "MATRIX ESPORTS"
];

export default function SocialProof() {
  return (
    <section className="bg-white py-20 lg:py-28 border-b border-warm-gray">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Logos Grid */}
        <div className="mb-20">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-dark/40 mb-8">
            Dipercaya Oleh Berbagai Komunitas & Perusahaan
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
            {LOGOS.map((logo, idx) => (
              <div 
                key={idx} 
                className="font-display text-lg lg:text-xl font-black tracking-tighter text-slate-dark select-none"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center space-x-2 mb-3">
            <span className="h-px w-8 bg-primary"></span>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Testimoni Klien
            </span>
          </div>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-slate-dark sm:text-5xl">
            Kata Mereka
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, idx) => (
            <div 
              key={idx} 
              className="flex flex-col justify-between p-8 bg-warm-gray border border-border-light rounded-sm relative"
            >
              {/* Quote Mark */}
              <span className="absolute top-4 right-6 font-display text-6xl text-slate-dark/5 select-none">“</span>
              
              <p className="text-sm leading-relaxed text-slate-dark/80 italic relative z-10">
                "{test.quote}"
              </p>
              
              <div className="mt-8 border-t border-slate-dark/10 pt-4">
                <p className="text-sm font-bold text-slate-dark uppercase">{test.author}</p>
                <p className="text-xs text-slate-dark/50 mt-0.5">{test.role}, <span className="font-semibold">{test.company}</span></p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
