import Navbar from "@/features/landing-page/components/Navbar";
import Hero from "@/features/landing-page/components/Hero";
import Services from "@/features/landing-page/components/Services";
import Portfolio from "@/features/landing-page/components/Portfolio";
import Kelebihan from "@/features/landing-page/components/Kelebihan";
import SocialProof from "@/features/landing-page/components/SocialProof";
import Footer from "@/features/landing-page/components/Footer";
import FloatingWhatsApp from "@/features/landing-page/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Portfolio />
        <Kelebihan />
        <SocialProof />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

