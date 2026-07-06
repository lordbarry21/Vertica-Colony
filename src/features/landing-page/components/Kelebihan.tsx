"use client";

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const FEATURES: Feature[] = [
  {
    title: "Tinta & Bahan Premium",
    description: "Kami hanya menggunakan tinta original premium serta bahan jersey Dry-fit antibakteri dan katun combet bersertifikat tinggi untuk kenyamanan maksimal.",
    icon: (
      <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122l.18-.18a3.75 3.75 0 00-5.304-5.304l-1.16 1.16a3.75 3.75 0 005.304 5.304l1.16-1.16z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c.071 0 .14-.002.21-.005a3.75 3.75 0 10-5.025-5.025c.003.07.005.14.005.21v3.75h-.005a3.75 3.75 0 105.025 5.025c-.07-.003-.14-.005-.21-.005H19.5V10.5z" />
      </svg>
    ),
  },
  {
    title: "Produksi Tepat Waktu",
    description: "Alur manajemen kerja profesional yang terjadwal rapi untuk memastikan setiap pesanan Anda selesai tepat waktu sesuai deadline yang disepakati.",
    icon: (
      <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Mesin Digital Presisi Tinggi",
    description: "Didukung dengan mesin DTF large format dan sublimasi cetak jersey terbaru yang menjamin ketajaman warna serta presisi cetak 99% mendekati desain.",
    icon: (
      <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      </svg>
    ),
  },
  {
    title: "Konsultasi & Layanan Desain",
    description: "Masih ragu dengan konsep desain baju Anda? Desainer profesional kami siap membantu mengarahkan dan memoles ide pakaian custom Anda secara gratis.",
    icon: (
      <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
      </svg>
    ),
  },
];

export default function Kelebihan() {
  return (
    <section id="kelebihan" className="bg-warm-gray py-20 lg:py-28 border-b border-warm-gray">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center space-x-2 mb-3">
            <span className="h-px w-8 bg-primary"></span>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Kelebihan Workshop Kami
            </span>
          </div>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-slate-dark sm:text-5xl">
            Kenapa Memilih Vertical Colony?
          </h2>
          <p className="mt-4 text-base text-slate-dark/70">
            Kami berkomitmen memberikan hasil sablon dan konveksi jersey terbaik di Tangerang dengan menggabungkan keahlian manual pengrajin kami dan presisi mesin modern.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {FEATURES.map((feat, idx) => (
            <div key={idx} className="flex gap-4 p-6 bg-white border border-border-light rounded-sm hover:shadow-md transition-shadow">
              <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-sm bg-primary/5">
                {feat.icon}
              </div>
              <div>
                <h3 className="font-display text-xl font-bold uppercase text-slate-dark">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-dark/70">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
