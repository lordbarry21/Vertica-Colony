"use client";

/* Hallmark · nav: Ft4 Dense colophon · Theme: Editorial · Differs from last: Ft2 Huge wordmark */

export default function Footer() {
  return (
    <footer id="lokasi" className="bg-slate-dark text-white/70 py-16 lg:py-24 border-t border-slate-dark relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 font-mono text-xs uppercase tracking-widest leading-relaxed">
        
        {/* Colophon Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16">
          
          {/* Column 1: Entity */}
          <div className="flex flex-col">
            <span className="text-white font-bold mb-4">01. Entity</span>
            <p>CV. VerticalColony Indonesia</p>
            <p>One Stop Garment Solution</p>
            <p>Tangerang, Banten</p>
            <p className="mt-4 opacity-50">Established for Quality.</p>
          </div>

          {/* Column 2: Operations */}
          <div className="flex flex-col">
            <span className="text-white font-bold mb-4">02. Operations</span>
            <div className="flex justify-between border-b border-white/10 pb-1 mb-1">
              <span>Mon—Fri</span>
              <span>0900—1700</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-1 mb-1">
              <span>Sat</span>
              <span>0900—1500</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-1">
              <span>Sun & Hol</span>
              <span>Closed</span>
            </div>
          </div>

          {/* Column 3: Communication */}
          <div className="flex flex-col">
            <span className="text-white font-bold mb-4">03. Comms</span>
            <p>T: +62 822-9948-8829</p>
            <p>E: info@verticalcolony.com</p>
            <div className="flex gap-4 mt-4">
              <a href="https://instagram.com/verticalcolony" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">[IG]</a>
              <a href="https://tiktok.com/@verticalcolonyofficial" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">[TK]</a>
              <a href="https://facebook.com/verticalcolonyind" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">[FB]</a>
            </div>
          </div>

          {/* Column 4: HQ */}
          <div className="flex flex-col">
            <span className="text-white font-bold mb-4">04. Headquarters</span>
            <p className="max-w-[200px]">
              Jl. Raya PLP Curug / Raya Kemuning No. RT 02/01
              <br/> Kemuning, Kec. Legok
              <br/> Kab. Tangerang
              <br/> Banten 15820
            </p>
          </div>

        </div>

        {/* Footer Bottom / Version Control */}
        <div className="flex flex-col sm:flex-row justify-between pt-8 border-t border-white/10 text-[10px] opacity-50">
          <p>© {new Date().getFullYear()} CV. VERTICALCOLONY INDONESIA. ALL RIGHTS RESERVED.</p>
          <p>VERSION 1.0.0 // BUILT BY ASEP GHODEL'S TEAM</p>
        </div>

      </div>
    </footer>
  );
}
