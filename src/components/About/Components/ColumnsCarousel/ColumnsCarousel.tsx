"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const easeExpo = [0.22, 1, 0.36, 1] as const;

type ColumnsCarouselProps = {
  /** páginas; cada página possui 3 colunas (strings) */
  pages: [string, string, string][];
  /** classes utilitárias para posicionar no grid do pai */
  className?: string;
  /** índice atual (controlado externamente) */
  currentIndex?: number;
  /** callback quando o índice muda */
  onIndexChange?: (index: number) => void;
  /** callback para expor o estado de transição */
  onTransitionChange?: (isTransitioning: boolean) => void;
};

export default function ColumnsCarousel({
  pages,
  currentIndex: externalIndex,
  onIndexChange,
  onTransitionChange,
}: ColumnsCarouselProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const ref = useRef<HTMLDivElement>(null);
  const isTransitioning = useRef(false);

  // Usa índice externo se fornecido, senão usa interno
  const index = externalIndex !== undefined ? externalIndex : internalIndex;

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
      const direction = goingDown ? 1 : -1;
      const next = index + direction;
      if (next < 0 || next >= pages.length) return; // deixa subir pro fullpage

      e.preventDefault();
      e.stopPropagation();

      // Define isTransitioning IMEDIATAMENTE
      isTransitioning.current = true;
      if (onTransitionChange) onTransitionChange(true);

      setDir(direction);

      if (onIndexChange) {
        onIndexChange(next);
      } else {
        setInternalIndex(next);
      }

      // libera após a animação (~600-700ms)
      setTimeout(() => {
        isTransitioning.current = false;
        if (onTransitionChange) onTransitionChange(false);
      }, 700);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [index, pages.length, onIndexChange, onTransitionChange]);

  const slide = {
    initial: (direction: 1 | -1) => ({
      opacity: 0,
      x: direction > 0 ? "100%" : "-100%",
    }),
    animate: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: easeExpo },
    },
    exit: (direction: 1 | -1) => ({
      opacity: 0,
      x: direction > 0 ? "-100%" : "100%",
      transition: { duration: 0.5, ease: easeExpo },
    }),
  };

  return (
    <div
      ref={ref}
      className="col-span-6 col-start-4 row-start-2 relative flex items-center"
    >
      <AnimatePresence custom={dir} mode="wait">
        <motion.div
          key={index}
          custom={dir}
          variants={slide}
          initial="initial"
          animate="animate"
          exit="exit"
          className="grid grid-cols-6 gap-4 w-full"
        >
          {pages[index].map((text, i) => {
            // Cada texto nas suas respectivas colunas
            const colStart = [2, 3, 5][i];

            return (
              <div
                key={i}
                className="self-start"
                style={{ gridColumnStart: colStart }}
              >
                <p
                  className="text-[#C6C4C4] whitespace-pre-line text-base"
                  style={{
                    lineHeight: 1.6,
                  }}
                >
                  {text}
                </p>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
