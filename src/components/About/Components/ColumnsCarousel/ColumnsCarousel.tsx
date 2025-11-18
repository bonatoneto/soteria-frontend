"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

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

  // Função para navegar
  const navigate = (direction: 1 | -1) => {
    if (isTransitioning.current) return;

    const next = index + direction;
    if (next < 0 || next >= pages.length) return;

    isTransitioning.current = true;
    setDir(direction);
    setIndex(next);
    setTimeout(() => (isTransitioning.current = false), 700);
  };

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
      className={[className, "relative overflow-hidden"]
        .filter(Boolean)
        .join(" ")}
    >
      <AnimatePresence custom={dir} mode="popLayout">
        <motion.div
          key={index}
          custom={dir}
          variants={slide}
          initial="initial"
          animate="animate"
          exit="exit"
          className="grid grid-cols-1 mt-20 md:mt-0 md:grid-cols-3 gap-x-[6vh] gap-y-8"
        >
          {pages[index].map((text, i) => (
            <p
              key={i}
              className="text-[#C6C4C4] whitespace-pre-line text-[clamp(0.75rem,0.80vw,1.125rem)]"
              style={{ lineHeight: 1.6 }}
            >
              {text}
            </p>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Controles de navegação */}
      <div className="flex items-center justify-end gap-3 mt-6 pr-8">
        <button
          onClick={() => navigate(-1)}
          disabled={index === 0}
          className="transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Depoimento anterior"
        >
          <Image
            className="cursor-pointer w-8 h-8 sm:w-10 sm:h-10 lg:w-7 lg:h-7"
            src="/assets/icons/arrow-left.svg"
            alt="icone de seta direcionada pra esquerda destinada a voltar depoimentos"
            height={20}
            width={20}
          />
        </button>
        <button
          onClick={() => navigate(1)}
          disabled={index === pages.length - 1}
          className="transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Próximo depoimento"
        >
          <Image
            className="cursor-pointer w-8 h-8 sm:w-10 sm:h-10 lg:w-7 lg:h-7"
            src="/assets/icons/arrow-right.svg"
            alt="icone de seta direcionada pra direita destinada a avançar depoimentos"
            height={20}
            width={20}
          />
        </button>
      </div>
    </div>
  );
}
