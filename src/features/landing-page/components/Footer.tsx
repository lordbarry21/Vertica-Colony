"use client";

/* Hallmark · nav: Ft5 Statement · Theme: Editorial · Differs from last: Ft4 Dense colophon */

export default function Footer() {
  return (
    <footer id="lokasi" className="bg-slate-dark text-white/70 py-16 lg:py-24 border-t border-slate-dark">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 flex flex-col justify-between min-h-[40vh]">
        
        {/* Ft5 Statement Sentence */}
        <div className="max-w-4xl mb-24">
          <p className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[1.1]">
            Bangun identitas komunitas Anda dengan kualitas <span className="text-primary italic">juara.</span>
          </p>
        </div>

        {/* Ft5 Meta Row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 lg:gap-8 pt-8 border-t border-white/10">
          
          <div className="flex flex-col gap-2">
            <span className="font-display text-2xl font-black uppercase text-white tracking-widest">
              VERTICAL<span className="text-primary">COLONY</span>
            </span>
            <div className="text-xs uppercase tracking-widest font-bold opacity-60 flex gap-4">
              <a href="https://instagram.com/verticalcolony" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">INSTAGRAM</a>
              <a href="https://tiktok.com/@verticalcolonyofficial" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">TIKTOK</a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 lg:gap-16 text-[10px] uppercase tracking-widest font-mono opacity-50">
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold opacity-100">MARKAS</span>
              <span>Jl. Raya PLP Curug No. RT 02/01</span>
              <span>Legok, Kab. Tangerang, Banten 15820</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold opacity-100">KONTAK</span>
              <span>+62 822-9948-8829</span>
              <span>+62 812-1097-1029</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold opacity-100">LEGAL</span>
              <span>© {new Date().getFullYear()} CV. Vertical Colony Indonesia.</span>
              <span>Founder: Asep Saepul Milah (Asep Ghodel)</span>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
