"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <a
      href="https://wa.me/6282299488829?text=Halo%20Vertical%20Colony,%20saya%20ingin%20tanya%20mengenai%20custom%20jersey/clothing"
      target="_blank"
      rel="noopener noreferrer"
      className="btn-press fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#20ba5a] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 overflow-hidden"
      aria-label="Chat WhatsApp"
    >
      {/* Pulse Effect */}
      <span className="absolute -inset-0.5 animate-ping rounded-full bg-[#25D366] opacity-35"></span>
      
      {/* WhatsApp Image Icon */}
      <Image 
        src="/images/whatsapp-app.png" 
        alt="WhatsApp" 
        width={48} 
        height={48} 
        className="relative z-10 h-full w-full object-cover scale-[1.35]" 
      />
    </a>
  );
}
