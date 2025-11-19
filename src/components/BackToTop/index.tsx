"use client";

import { useFooter } from "@/contexts/FooterContext";
import { useMenu } from "@/contexts/MenuContext";
import Image from "next/image";

export default function BackToTop() {
  const { showBackToTop, scrollToTopHandler } = useFooter();
  const { isMenuOpen } = useMenu();

  const scrollToTop = () => {
    if (scrollToTopHandler) {
      scrollToTopHandler();
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed top-8 right-4 md:top-14 md:right-12 z-1000 cursor-pointer transition-all duration-500 hover:opacity-80 bg-transparent border-none p-2
        ${showBackToTop && !isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
      `}
      aria-label="Voltar ao topo"
    >
      <Image
        src="/assets/icons/top-arrow.png"
        width={32}
        height={32}
        alt="Voltar ao topo"
        priority
      />
    </button>
  );
}
