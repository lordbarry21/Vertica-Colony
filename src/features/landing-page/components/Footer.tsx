"use client";

/*
  Hallmark · feature: Statement Footer
  Theme: Dark Cinematic Close
*/

export default function Footer() {
  return (
    <footer id="lokasi" className="bg-slate-dark text-white/70 py-16 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Big Statement */}
        <div className="max-w-4xl mb-16 sm:mb-20 lg:mb-24">
          <p className="font-display text-3xl sm:text-4xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-[1.1]">
            Bangun identitas komunitas Anda dengan kualitas{" "}
            <span className="text-primary italic">juara.</span>
          </p>
        </div>

        {/* Meta Row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 lg:gap-12 pt-8 lg:pt-12 border-t border-white/10">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <span className="font-display text-xl sm:text-2xl font-black uppercase text-white tracking-widest">
              VERTICAL<span className="text-primary">COLONY.</span>
            </span>
            <div className="flex gap-4 text-[10px] uppercase tracking-widest font-bold">
              <a
                href="https://instagram.com/verticalcolony"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://tiktok.com/@verticalcolonyofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>

          {/* Info Columns */}
          <div className="flex flex-col sm:flex-row gap-8 lg:gap-12 text-[10px] uppercase tracking-widest">
            <div className="flex flex-col gap-1.5">
              <span className="text-white font-bold">Markas</span>
              <span className="text-white/50">Jl. Raya PLP Curug No. RT 02/01</span>
              <span className="text-white/50">Legok, Kab. Tangerang, Banten 15820</span>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-white font-bold">Kontak</span>
              <span className="text-white/50">+62 822-9948-8829</span>
              <span className="text-white/50">+62 812-1097-1029</span>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-white font-bold">Legal</span>
              <span className="text-white/50">© {new Date().getFullYear()} CV. Vertical Colony Indonesia.</span>
              <span className="text-white/40">Founder: Asep Saepul Milah (Asep Ghodel)</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
