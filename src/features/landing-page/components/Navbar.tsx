"use client";

/* Hallmark · nav: N9 Edge-aligned minimal · Theme: Editorial · Differs from last: N1b SaaS */

export default function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md">
      <div className="flex h-20 items-center justify-between px-6 lg:px-12">
        {/* Left: Wordmark */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-display text-2xl font-black tracking-tight text-slate-dark transition-opacity hover:opacity-80"
        >
          VERTICAL<span className="text-primary">COLONY.</span>
        </button>

        {/* Right: Edge CTA */}
        <a
          href="https://wa.me/6282299488829?text=Halo%20Vertical%20Colony,%20saya%20ingin%20tanya%20mengenai%20custom%20jersey/clothing"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-press hidden sm:inline-flex items-center justify-center rounded-sm border-2 border-slate-dark px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-dark transition-all hover:bg-slate-dark hover:text-white"
        >
          Hubungi Kami
        </a>

        {/* Mobile Edge CTA (Icon only or smaller text to preserve space) */}
        <a
          href="https://wa.me/6282299488829?text=Halo%20Vertical%20Colony"
          target="_blank"
          rel="noopener noreferrer"
          className="sm:hidden text-xs font-bold uppercase tracking-widest text-slate-dark underline underline-offset-4 decoration-2 decoration-primary"
        >
          Hubungi
        </a>
      </div>
    </nav>
  );
}
