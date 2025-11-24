"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useFooter } from "@/contexts/FooterContext";

const easeExpo = [0.22, 1, 0.36, 1] as const;

export default function BackToTop() {
  const { showBackToTop, scrollToTopHandler } = useFooter();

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
    <AnimatePresence>
      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3, ease: easeExpo }}
          onClick={scrollToTop}
          className="fixed top-7 right-3 md:top-12 md:right-10 z-50 p-3 rounded-full text-basic-gray-02 transition-colors duration-300"
          aria-label="Back to top"
        >
          <ArrowUp className="w-8 h-8" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
