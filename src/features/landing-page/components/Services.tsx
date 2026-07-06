"use client";

import Image from "next/image";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
}

const SERVICES: ServiceItem[] = [
  {
    id: "jersey-printing",
    title: "Jersey Full Printing",
    description: "Cetak jersey olahraga custom dengan teknologi sublimasi terbaik. Warna menyerap ke serat kain, dijamin tajam, anti luntur, dan awet.",
    image: "/images/jersey-printing.png",
    features: ["Bahan Dry-fit Premium", "Bebas custom desain & warna", "Sangat nyaman untuk olahraga"],
  },
  {
    id: "sablon-dtf",
    title: "Sablon DTF (Direct To Film)",
    description: "Solusi sablon kaos satuan maupun lusinan dengan detail tinggi. Warna full color, gradasi halus, tekstur lentur dan tahan cuci.",
    image: "/images/dtf-printing.png",
    features: ["Bisa pesan satuan", "Detail gambar tajam & gradasi", "Proses pengerjaan cepat"],
  },
  {
    id: "sablon-manual",
    title: "Sablon Manual",
    description: "Sablon kaos klasik dengan tinta berkualitas tinggi (Plastisol/Rubber). Sangat awet dan ekonomis untuk produksi partai besar.",
    image: "/images/screen-printing.png",
    features: ["Tinta Plastisol/Rubber berkualitas", "Sangat ekonomis untuk partai besar", "Tahan bertahun-tahun"],
  },
  {
    id: "cutting-polyflex",
    title: "Cutting Polyflex",
    description: "Sablon nama dan nomor punggung jersey atau desain logo minimalis satu warna menggunakan bahan polyflex berkualitas tinggi.",
    image: "/images/polyflex-cutting.png",
    features: ["Bahan Polyflex merekat kuat", "Presisi potongan tinggi", "Sangat cocok untuk nomor jersey"],
  },
];

export default function Services() {
  return (
    <section id="layanan" className="bg-warm-gray py-20 lg:py-28 border-b border-warm-gray">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center space-x-2 mb-3">
            <span className="h-px w-8 bg-primary"></span>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Layanan Konveksi & Sablon
            </span>
          </div>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-slate-dark sm:text-5xl">
            Layanan Kami
          </h2>
          <p className="mt-4 text-base text-slate-dark/70">
            Kami menyediakan berbagai pilihan metode produksi pakaian custom untuk menyesuaikan kebutuhan komunitas, instansi, atau brand lokal Anda.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              className="group flex flex-col justify-between bg-white border border-border-light rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div>
                {/* Service Image Container */}
                <div className="relative h-64 lg:h-72 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-w-7xl) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300"></div>
                </div>

                {/* Service Details */}
                <div className="p-6 lg:p-8">
                  <h3 className="font-display text-2xl font-bold uppercase text-slate-dark group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-dark/70">
                    {service.description}
                  </p>

                  {/* Bullet Features */}
                  <ul className="mt-6 space-y-2 border-t border-warm-gray pt-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-xs text-slate-dark/80 font-medium">
                        <svg className="h-4 w-4 text-primary mr-2.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 lg:p-8 pt-0">
                <a
                  href={`https://wa.me/6281234567890?text=Halo%20Vertical%20Colony,%20saya%20tertarik%20dengan%20layanan%20${encodeURIComponent(service.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press flex w-full items-center justify-center rounded-sm border border-slate-dark bg-slate-dark text-white py-3 text-xs font-bold uppercase tracking-wider transition-all hover:bg-primary hover:border-primary group-hover:bg-primary group-hover:border-primary"
                >
                  Pesan {service.title}
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
