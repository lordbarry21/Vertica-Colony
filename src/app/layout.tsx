import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vertical Colony | Premium Custom Clothing & Printing Tangerang",
  description: "Jasa konveksi dan sablon premium di Tangerang. Spesialis jersey full printing, sablon DTF, manual, dan cutting polyflex untuk B2B & B2C dengan kualitas sportswear terbaik.",
  keywords: ["sablon jersey tangerang", "konveksi tangerang", "sablon dtf tangerang", "jersey full printing", "sablon manual", "polyflex", "vertical colony"],
  openGraph: {
    title: "Vertical Colony | Premium Custom Clothing & Printing",
    description: "Jasa konveksi dan sablon premium di Tangerang. Spesialis jersey full printing, sablon DTF, manual, dan cutting polyflex.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body bg-white text-slate-dark">{children}</body>
    </html>
  );
}

