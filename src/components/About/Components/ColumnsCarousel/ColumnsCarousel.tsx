// components/Services/ColumnsCarousel.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const easeExpo = [0.22, 1, 0.36, 1] as const;

type ColumnsCarouselProps = {
  /** páginas; cada página possui 3 colunas (strings) */
  pages: [string, string, string][];
  /** classes utilitárias para posicionar no grid do pai */
  className?: string;
};

export default function ColumnsCarousel({
  pages,
  className,
}: ColumnsCarouselProps) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const ref = useRef<HTMLDivElement>(null);
  const isTransitioning = useRef(false);

  // wheel local: troca página e bloqueia bolha enquanto anima
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (isTransitioning.current) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const goingDown = e.deltaY > 0;
      const next = index + (goingDown ? 1 : -1);
      if (next < 0 || next >= pages.length) return; // deixa subir pro fullpage

      e.preventDefault();
      e.stopPropagation();

      isTransitioning.current = true;
      setDir(goingDown ? 1 : -1);
      setIndex(next);
      // libera após a animação (~600-700ms)
      setTimeout(() => (isTransitioning.current = false), 700);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [index, pages.length]);

  const slide = {
    initial: (direction: 1 | -1) => ({
      opacity: 0,
      x: direction > 0 ? "20vw" : "-20vw",
      filter: "blur(6px)",
    }),
    animate: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: easeExpo },
    },
    exit: (direction: 1 | -1) => ({
      opacity: 0,
      x: direction > 0 ? "-20vw" : "20vw",
      filter: "blur(6px)",
      transition: { duration: 0.55, ease: easeExpo },
    }),
  };

  return (
    <div
      ref={ref}
      className={[className, "relative overflow-hidden"].filter(Boolean).join(" ")}
    >
      <AnimatePresence custom={dir} mode="popLayout">
        <motion.div
          key={index}
          custom={dir}
          variants={slide}
          initial="initial"
          animate="animate"
          exit="exit"
          className="grid grid-cols-1 md:grid-cols-3 gap-x-[6vh] gap-y-8"
        >
          {pages[index].map((text, i) => (
            <p
              key={i}
              className="text-[#C6C4C4] whitespace-pre-line text-[1.667vh]"
              style={{ lineHeight: 1.6 }}
            >
              {text}
            </p>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
