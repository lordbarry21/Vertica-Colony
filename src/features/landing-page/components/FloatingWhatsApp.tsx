"use client";

import { useEffect, useState } from "react";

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
      className="btn-press fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#20ba5a] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      aria-label="Chat WhatsApp"
    >
      {/* Pulse Effect */}
      <span className="absolute -inset-0.5 animate-ping rounded-full bg-[#25D366] opacity-35"></span>
      
      {/* WhatsApp SVG Icon */}
      <svg className="relative h-7 w-7 fill-current" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.024-.014-.507-.25-5.863-1.077c-.08-.024-.14-.035-.203-.035-.116 0-.223.05-.295.14-.147.18-.636.8-1.503 1.03-.43.11-.86-.11-1.06-.52-.365-.7-.84-1.314-1.4-1.815-.556-.498-1.18-.888-1.856-1.157-.38-.15-.57-.594-.46-1 .218-.838.784-1.36.953-1.492.09-.072.14-.177.14-.294a20.082 20.082 0 00-.035-.2c-.83-5.35-1.066-5.836-1.08-5.862C4.54 1.488 4.298 1 3.53 1c-.37 0-.74.19-.99.55C2.26 2.05 1.5 3.32 1.5 4.88c0 2.27 1.01 4.41 2.83 5.92 1.93 1.6 4.3 2.7 6.84 3.25.96.21 1.91.31 2.83.31 2.5 0 4.77-.73 6.46-2.07.41-.33.52-.89.24-1.32l-1.23-1.59zM12.03 21c-1.79 0-3.52-.47-5.05-1.35l-.36-.21-3.75.98.99-3.66-.23-.37C2.7 14.85 2.22 13.06 2.22 11.22c0-5.39 4.39-9.78 9.78-9.78s9.78 4.39 9.78 9.78-4.39 9.78-9.78 9.78z" />
      </svg>
    </a>
  );
}
