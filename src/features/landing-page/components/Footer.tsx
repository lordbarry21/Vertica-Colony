"use client";

export default function Footer() {
  return (
    <footer id="lokasi" className="bg-slate-dark text-white pt-16 pb-8 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand & Contact Info */}
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-bold tracking-tight">
              VERTICAL<span className="text-primary">COLONY.</span>
            </h3>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Penyedia jasa konveksi baju olahraga, jersey printing, sablon kaos manual & digital berkualitas premium di Tangerang.
            </p>
            <div className="space-y-3">
              <p className="flex items-center text-sm text-white/80">
                <svg className="h-5 w-5 text-primary mr-3" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H13.5M10.5 22.5H13.5M6.75 3.75h10.5a2.25 2.25 0 012.25 2.25v12a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 18V6a2.25 2.25 0 012.25-2.25z" />
                </svg>
                +62 812-3456-7890
              </p>
              <p className="flex items-center text-sm text-white/80">
                <svg className="h-5 w-5 text-primary mr-3" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                info@verticalcolony.com
              </p>
            </div>
            
            {/* Social Media & E-Commerce Icons */}
            <div className="flex space-x-4 pt-2">
              <a href="https://instagram.com/verticalcolony.katalog" target="_blank" rel="noopener noreferrer" className="h-10 w-10 flex items-center justify-center rounded-sm bg-white/5 hover:bg-primary transition-colors" aria-label="Instagram">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="https://tiktok.com/@verticalcolony" target="_blank" rel="noopener noreferrer" className="h-10 w-10 flex items-center justify-center rounded-sm bg-white/5 hover:bg-primary transition-colors" aria-label="TikTok">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.07-2.89-.48-4.14-1.25-.09.1-.17.2-.26.3-.06 4.07.11 8.15-.17 12.21-.3 4.22-3.8 7.73-8.08 7.75-4.5.15-8.58-3.41-8.77-7.92-.25-4.81 3.73-9.25 8.56-9.19.08 3.96.02 7.92.05 11.88.08.06.16.12.24.18 1.92.74 4.3-.43 4.45-2.5.12-2.31-.05-4.63-.03-6.94-.02-2.6-.01-5.19-.01-7.79-.19-.02-.37-.05-.56-.05-1.68-.01-3.32-.73-4.52-1.9A8.16 8.16 0 0112.53.02z" />
                </svg>
              </a>
              <a href="https://tokopedia.com" target="_blank" rel="noopener noreferrer" className="h-10 w-10 flex items-center justify-center rounded-sm bg-white/5 hover:bg-primary transition-colors font-display text-[10px] font-bold" aria-label="Tokopedia">
                TOKO
              </a>
            </div>
          </div>
          
          {/* Column 2: Hours & Details */}
          <div className="space-y-6">
            <h4 className="font-display text-lg font-bold uppercase tracking-wider text-white/90">
              Jam Operasional
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Senin - Jumat:</span>
                <span className="font-semibold text-white">09.00 - 17.00 WIB</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Sabtu:</span>
                <span className="font-semibold text-white">09.00 - 15.00 WIB</span>
              </li>
              <li className="flex justify-between">
                <span>Minggu & Hari Libur:</span>
                <span className="text-primary font-bold">Tutup</span>
              </li>
            </ul>

            <h4 className="font-display text-lg font-bold uppercase tracking-wider text-white/90 pt-2">
              Alamat Workshop
            </h4>
            <p className="text-sm text-white/70 leading-relaxed">
              Jalan Legok Karawaci, No. 45, Kecamatan Legok, Kabupaten Tangerang, Banten 15820.
            </p>
          </div>

          {/* Column 3: Google Maps Embed */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-bold uppercase tracking-wider text-white/90">
              Lokasi Workshop
            </h4>
            <div className="relative w-full h-48 bg-slate-800 rounded-sm overflow-hidden border border-white/10">
              {/* Embed Google Maps: Legok, Tangerang */}
              <iframe
                title="Lokasi Vertical Colony Tangerang"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.9189736853755!2d106.6033321!3d-6.2743841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fde3b3338575%3A0xe54ef9bd35db6cbb!2sLegok%2C%20Kec.%20Legok%2C%20Kabupaten%20Tangerang%2C%20Banten!5e0!3m2!1sid!2sid!4v1783320000000!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
              ></iframe>
            </div>
          </div>

        </div>

        {/* Footer Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Vertical Colony. All Rights Reserved.</p>
          <p className="mt-2 sm:mt-0">Design & Build with Pride in Tangerang.</p>
        </div>

      </div>
    </footer>
  );
}
