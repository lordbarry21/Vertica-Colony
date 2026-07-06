# Product Requirements Document (PRD): Vertical Colony Website

## 1. Overview

Proyek ini bertujuan untuk merombak ulang (redesign) website Vertical Colony, sebuah perusahaan konveksi dan sablon (DTF, Manual, Cutting Polyflex, Jersey Full Printing) yang berlokasi di Tangerang. Website baru ini akan membuang elemen-elemen berat (seperti animasi 3D) dan beralih ke desain yang *clean, lightning-fast*, dan elegan dengan gaya *Editorial Minimalism* atau *Brutalist Clean* (terinspirasi dari brand sportswear seperti Nike dan Adidas).

## 2. Target Audience

- **B2B:** Komunitas, instansi, atau perusahaan yang membutuhkan seragam/merchandise.
- **B2C:** Individu yang membutuhkan jasa sablon satuan atau lusinan dengan kualitas premium.

## 3. UI/UX Principles (Aturan Desain)

- **Zero Scroll-Jacking & No 3D:** Interaksi scroll harus natural. Tidak ada aset 3D yang membebani proses loading.
- **Micro-interactions:** Menggunakan transisi CSS yang mulus (200-300ms) untuk efek *hover* dan klik (misal: tombol sedikit mengecil `scale(0.98)` saat diklik menyerupai tombol fisik).
- **Typography-Driven:** Mengandalkan tipografi yang kuat, tebal, dan berkarakter. Kombinasi font tegas seperti `Geist` atau `Oswald` untuk Headline, dan `Inter` untuk teks paragraf.
- **Whitespace:** Ruang kosong yang luas dan berani untuk menonjolkan kejelasan informasi dan foto produk.

## 4. Opsi Palet Warna

**Opsi Terpilih: "Printful Style" (Modern Tech-Craft)**

- Background: Putih bersih (#FFFFFF) & Abu-abu hangat (#F9F9F9)
- Teks Utama: Dark Slate (#222222)
- Aksen: Merah Bata / Coral (#E53935) atau aksen warna identitas Vertical Colony.
- Vibe: Profesional, fokus jualan jasa, dan B2B/B2C friendly.

## 5. Core Features (Fitur Utama)

1. **High-Impact Hero Section:**
   - Headline raksasa: "PREMIUM CUSTOM CLOTHING & PRINTING"
   - Dua tombol CTA utama: "Pesan Sekarang" (WA) & "Lihat Katalog".
2. **Service Grid (Layanan Kami):**
   - Grid Card minimalis yang menampilkan: DTF, Sablon Manual, Polyflex, dan Jersey Printing. Dilengkapi efek *hover* elegan (misal gambar *zoom in* perlahan).
3. **Katalog Portofolio (Bite-sized):**
   - Menampilkan hasil kerja nyata dan terbaru dengan layout *Masonry* atau *Grid* (mengambil referensi dari Instagram @verticalcolony.katalog).
4. **Social Proof (Kredibilitas):**
   - Section minimalis untuk testimoni dan deretan logo klien/komunitas.
5. **Footer & Lokasi:**
   - Embed Google Maps (Legok, Tangerang), informasi jam operasional, link Tokopedia, Instagram, dan TikTok.
6. **Floating WhatsApp CTA:**
   - Tombol chat WhatsApp statis di pojok kanan bawah agar klien bisa berkonsultasi kapan saja.

## 6. Implementation Plan (Fase Eksekusi)

**Tech Stack:** Next.js + Tailwind CSS.

- **Phase 1: Setup & Layout Dasar**
  - Setup Next.js, hapus boilerplate, konfigurasi Tailwind sesuai palet warna pilihan.
  - Buat komponen Global Navbar (Sticky) dan Global Footer.
- **Phase 2: Homepage Development**
  - Bangun Hero Section dengan *split layout* (teks & foto) atau *center alignment*.
  - Bangun Service Card Component.
  - Bangun section "Kelebihan Kami" (Tinta Premium, Cepat, dll).
- **Phase 3: Katalog & Interaksi Kontak**
  - Bangun komponen Grid Portofolio foto *high-res*.
  - Pasang komponen Floating WhatsApp CTA.
- **Phase 4: Finalisasi & Deployment**
  - Mobile responsiveness check & QA (mengingat 80% klien mengakses lewat HP).
  - Push kode ke Private GitHub Repo.
  - Deploy ke Vercel (Auto-deploy pada setiap *push*).
