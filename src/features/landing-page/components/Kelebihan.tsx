"use client";

/* Hallmark · feature: F3 Tabular spec sheet · Theme: Editorial · Differs from last: T2 Logo wall */

interface Feature {
  title: string;
  description: string;
  specs: string;
}

const FEATURES: Feature[] = [
  {
    title: "One-Stop Solution",
    description: "Klien tidak perlu repot memecah vendor. Dari pembelian bahan, desain, potong, sablon/printing, hingga jahit, semuanya selesai terintegrasi di satu atap.",
    specs: "In-house production",
  },
  {
    title: "Standar Kejurnas",
    description: "Bahan yang kami gunakan telah teruji di lapangan olahraga ekstrem/kompetitif. Menggunakan material unggulan seperti Dry-fit antibakteri dan Katun Combed.",
    specs: "Premium fabrics",
  },
  {
    title: "Teknologi & SDM",
    description: "Kami menggabungkan presisi mesin DTF & sublimasi modern berskala besar dengan keahlian SDM sablon manual plastisol konvensional yang terampil.",
    specs: "Tech + Artisan",
  },
  {
    title: "Layanan Desain",
    description: "Masih ragu dengan konsep desain baju Anda? Desainer profesional kami siap membantu mengarahkan dan memoles ide pakaian custom Anda.",
    specs: "Free consultation",
  },
];

export default function Kelebihan() {
  return (
    <section id="kelebihan" className="bg-warm-gray py-24 lg:py-32 border-b border-border-light">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        
        {/* Section Header */}
        <header className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <h2 className="font-display text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-dark">
              Workshop <br/> Specifications.
            </h2>
          </div>
          <div className="md:col-span-4 text-left md:text-right">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Kenapa Memilih Kami?
            </p>
          </div>
        </header>

        {/* F3 Tabular Spec Sheet */}
        <div className="flex flex-col border-t-2 border-slate-dark">
          
          {/* Table Header */}
          <div className="hidden md:flex flex-row py-4 border-b border-slate-dark/20 text-[10px] font-bold uppercase tracking-widest text-slate-dark/50">
            <div className="w-16">No</div>
            <div className="w-1/3">Capability</div>
            <div className="w-1/4">Specification</div>
            <div className="flex-1">Detail</div>
          </div>

          {/* Table Rows */}
          {FEATURES.map((feat, idx) => (
            <div 
              key={idx} 
              className="group flex flex-col md:flex-row md:items-start py-8 lg:py-10 border-b border-border-light hover:bg-white transition-colors cursor-default"
            >
              <div className="w-full md:w-16 font-mono text-sm text-slate-dark/30 group-hover:text-primary transition-colors mb-4 md:mb-0">
                0{idx + 1}
              </div>
              <div className="w-full md:w-1/3 font-display text-xl lg:text-2xl font-bold uppercase text-slate-dark mb-2 md:mb-0 md:pr-8">
                {feat.title}
              </div>
              <div className="w-full md:w-1/4 text-xs font-bold uppercase tracking-widest text-slate-dark/50 mb-4 md:mb-0 md:pr-8">
                {feat.specs}
              </div>
              <div className="flex-1 text-sm text-slate-dark/70 leading-relaxed pr-4">
                {feat.description}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

