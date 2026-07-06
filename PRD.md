# Product Requirement Document (PRD): Vertical Colony - High-End B2B/B2C Garment Portal & Configurator

## 1. Executive Summary & Vision
**Vertical Colony** (*One Stop Garment Solution*) berpusat di Tangerang di bawah kepemimpinan Asep Saepul Milah. Sebagai vendor resmi untuk event berskala nasional seperti **Kejurnas Kabupaten Tangerang** serta bermitra dengan ratusan *brand* lokal dan instansi, Vertical Colony membutuhkan kehadiran digital yang sejajar dengan studio desain agensi global dan *brand* apparel kelas dunia.

Website ini didesain tidak sekadar sebagai katalog pasif, melainkan sebagai **Platform Manufaktur & Kolaborasi Interaktif**. Dengan mengadopsi prinsip desain *Awwwards-Tier*, *Linear-clean*, dan *Apple-esque liquid glass*, portal ini akan memvisualisasikan kredibilitas tinggi, memperlihatkan jejak prestasi secara transparan, serta menyediakan **Interactive Jersey & Apparel Configurator** langsung di peramban (browser).

---

## 2. Target Audience & User Personas
1. **B2B / Government Procurement:** Panitia event olahraga, dinas pemerintahan, dan manajer HR korporat yang mencari vendor seragam/jersey dengan kapasitas besar, mutu terjamin, dan rekam jejak jelas.
2. **Clothing Brand Founders / Distro Owners:** Kreator mode muda yang membutuhkan jasa *makloon*, sablon DTF/Plastisol presisi, dan *supply chain* garment yang reliabel.
3. **Sports Club / Community Leaders:** Kapten tim futsal, sepeda, lari, atau e-sports yang ingin memesan jersey *custom full printing* dengan mudah dan cepat.

---

## 3. Design Engineering Mandate (Anti-Slop & High-End Visuals)
Mengacu pada standar *Vanguard UI Architect*:
* **Palette & Tone:** *Ethereal Glass & Dark Tech* (`#050505` OLED Black background, ambient emerald/cyber-blue radial glow) ATAU *Cold Luxury* (Silver-grey, chrome, off-black, tanpa AI-purple slop / beige yang membosankan).
* **Typography:** Display font modern bergaya Grotesk (`Geist`, `Cabinet Grotesk`, `Clash Display`, atau `Plus Jakarta Sans`). **Dilarang keras** menggunakan font standar seperti Inter, Arial, atau Roboto.
* **Component Architecture:** Menggunakan teknik **Double-Bezel (Doppelrand)** untuk kartu dan kontainer. Kombinasi *outer shell* aluminium/glass dengan *inner core* ber-highlight halus.
* **Button Physics:** CTA dengan pola *Button-in-Button* (ikon panah trailing di dalam sirkel mandiri) dan fisika magnetik pada saat *hover* (`scale-[0.98]`).
* **Strict Anti-Patterns:** **Nol em-dash (`—`)** pada seluruh teks/copy. Dilarang menggunakan *placeholder* kotak div standar atau *lorem ipsum*. Semua data prestasi dan sosial media harus nyata.

---

## 4. Key Website Modules & Feature Specifications

### Module 1: The Asymmetric Split Hero & Credibility Anchor
* **Headline:** Display Grotesk masif (maksimal 2 baris) yang langsung menyatakan dominasi di industri garment & *sublimation printing*.
* **Subtext:** Maksimal 20 kata, menjelaskan posisi sebagai *One Stop Garment Solution* di Tangerang dengan standar kualitas Kejurnas.
* **Interactive Element:** *Floating Badge* dinamis "Official Partner Kejurnas Kab. Tangerang" dengan *shimmer effect*.
* **CTA Group:** 
  - Primary Pill: "Mulai Konsultasi & Order" (mengarah ke WhatsApp / Order Engine).
  - Secondary: "Buka Configurator 3D/2D".

### Module 2: The "Kandank Iwak" & Prestige Collab Wall (Social Proof)
* **Logo & Partner Matrix:** Menampilkan logo-logo mitra secara bersih (B2G, Klub Olahraga, Brand Lokal, dan event Kejurnas) tanpa label teks kategori di bawahnya.
* **Case Study Cards (Double-Bezel):** Menyoroti 3 kolaborasi terbesar (misal: *Produksi Ribuan Jersey Kejurnas*, *Seragam PDH Instansi*, *Clothing Accelerator Partner*) dengan metrik nyata (waktu pengerjaan, kuantitas, teknik sablon).

### Module 3: Core Services Bento Grid
Grid asimetris bervariasi dengan animasi *entry stagger* (Motion/React) untuk menjelaskan 4 pilar layanan:
1. **Jersey Full Printing (Sublimation):** Warna anti-luntur, bahan *breathable*, custom nama/nomor.
2. **Sablon Multi-Teknik:** DTF (Direct to Film) presisi tinggi, Plastisol/Rubber manual bertekstur, & Polyflex.
3. **Konveksi & Custom Apparel:** Kemeja PDL/PDH, Hoodie, Jaket Varsity/Bomber, & Grosir Kaos Polos.
4. **Makloon & Brand Accelerator:** Jasa print & press serta jahit massal untuk mendukung *brand* lokal berkembang.

### Module 4: Interactive Apparel Configurator (Client-Side Differentiator)
* **Visualizer Workspace:** Fitur interaktif di mana user dapat memilih tipe apparel (Jersey Futsal, Kaos Polos, Hoodie, Kemeja).
* **Live Customization:** 
  - Ubah warna dasar dan warna aksen secara *real-time*.
  - Pilih teknik sablon (DTF vs Sublimasi vs Plastisol) dengan penjelasan visual perbedaan tekstur.
  - Estimasi harga otomatis berdasarkan kuantitas (Tiered Pricing Calculator: 12 pcs, 50 pcs, 100+ pcs).
* **Export / Send to WhatsApp:** Hasil konfigurasi (berupa ringkasan spek & warna) langsung tersusun menjadi format pesan rapi untuk dikirim ke tim admin Vertical Colony.

### Module 5: The Trophy Room (Prestasi & Penghargaan)
* Struktur layout *Z-Axis Cascade* atau *Horizontal Pills*.
* Menampilkan penghargaan, sertifikasi kualitas jahitan, serta dokumentasi foto/video *Behind The Scenes* (BTS) dari mesin press sublimasi dan pabrik konveksi.

### Module 6: Omnichannel Social Hub & Contact Directory
* **Social Media Matrix:** Terintegrasi lengkap dengan tautan aktif dan *handle* resmi:
   - TikTok: `@verticalcolonyofficial` (Pusat video BTS & produksi)
   - Instagram: `@verticalcolony` (Vendor Konveksi & Jersey Full Printing - 1K+ followers) dan `@vertical.colony` (Katalog)
   - Facebook: `Vertical Colony Ghodel` (Asep Saepul Milah) & `verticalcolonyind`
   - Maps: CV. Vertical Colony Indonesia (Jl. Raya PLP Curug / Kemuning)
* **HQ & Workshop Location:** Integrasi koordinat Google Maps (Jl. Raya PLP Curug / Kemuning, Tangerang).
* **Direct Hotline:** WhatsApp Business & Telepon (`0822-9948-8829`).

---

## 5. Technical Architecture & Tech Stack
* **Framework:** React / Next.js 14+ (App Router, Server Components untuk SEO & performa maksimal).
* **Styling:** Tailwind CSS v4 dengan pemanfaatan variabel desain sistem modular dan *dark theme* murni.
* **Animation & Physics:** `motion/react` (Framer Motion) untuk transisi *spring physics*, micro-interactions, dan *scroll-reveal staggers*.
* **Icons:** Phosphor Icons / HugeIcons (stroke ringan 1.5px). Dilarang memakai Lucide standar atau icon berbobot tebal.
* **Deployment & CI/CD:** Siap di-deploy langsung ke **Vercel** (`vercel --yes --prod`) dengan repositori Git privat di GitHub.
* **Performance Targets:** LCP < 2.5s, INP < 200ms, CLS < 0.1, serta responsif sempurna di perangkat mobile (menggunakan `min-h-[100dvh]` dan *fallback* grid 1 kolom).

---

## 6. MVP Release Roadmap & Implementation Steps
1. **Phase 1: Setup & Design System Scaffold**
   - Inisialisasi Next.js/React project dengan Tailwind CSS.
   - Konfigurasi tema warna (*Ethereal Glass* / *Cold Luxury*) dan font Grotesk modern.
   - Pembangunan komponen dasar *Double-Bezel* dan *Button-in-Button*.
2. **Phase 2: Core Pages & Content Integration**
   - Perakitan Hero Section, Bento Grid Layanan, Trophy Room, dan Social Proof Wall berdasarkan data riil analisa.md.
3. **Phase 3: Interactive Configurator Development**
   - Pembangunan kalkulator harga live & visualizer warna jersey/kaos berbasis state interaktif.
4. **Phase 4: Pre-Flight Audit & Deployment**
   - Pemeriksaan ketat aturan anti-slop (penghapusan em-dash, pengecekan kontras tombol AA/AAA, optimasi mobile).
   - Push ke Private GitHub Repository & Instant Deploy ke Vercel.
