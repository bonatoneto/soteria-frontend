import Link from "next/link";
import Image from "next/image";
import { MouseEvent, useRef, useState } from "react";
import GridContainer from "@/components/GridContainer";
import View from "./View";
import { motion, AnimatePresence } from "framer-motion";
import { cubicBezier } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

export const containerStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      ease: easeExpo,
      duration: 1,
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

export const itemFadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { ease: easeExpo, duration: 0.75 },
  },
};

export type CasePreviewProps = {
  title: string;
  cover: string;
  uid: string;
  /** novo: três colunas com logo e texto */
  items: { logo: string; text: string }[];
};

export default function MessagePreview({
  title,
  cover,
  uid,
  items,
}: CasePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <Link href={`/cases/${uid}`}>
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative overflow-hidden"
        variants={containerStagger}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.6, once: false }}
      >
        <GridContainer cover={cover} cols={6} rows={2}>
          {/* Título — mantém exatamente sua config */}
          <motion.h2
            variants={itemFadeUp}
            initial={false}
            className="mt-16 flex self-center col-span-6 text-[#C6C4C4] break-words hyphens-auto text-[clamp(1.5rem,3vw,5rem)] leading-[clamp(1.5rem,3vw,5rem)] text-left"
          >
            {title}
          </motion.h2>

          {/* Desktop: Grid normal */}
          <div className="hidden lg:grid pt-[40px] px-4 xl:px-[19.63vh] col-span-6 row-start-2 h-full grid-cols-3 gap-x-[15.926vh] gap-y-8 items-start overflow-hidden">
            {items.slice(0, 3).map((it, idx) => (
              <motion.div
                key={idx}
                variants={itemFadeUp}
                className="flex flex-col items-start w-full"
              >
                <div className="w-full flex items-start justify-start mb-4">
                  <Image
                    src={it.logo}
                    alt={`logo-${idx + 1}`}
                    width={240}
                    height={120}
                    className="h-auto max-h-[8vh] w-auto max-w-[9.259vh] object-contain"
                    priority={idx === 0}
                  />
                </div>

                <p
                  className="text-[#C6C4C4] whitespace-pre-line text-[clamp(0.75rem,0.80vw,1.125rem)]"
                  style={{
                    lineHeight: 1.6,
                  }}
                >
                  {it.text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Mobile/Tablet: Carousel */}
          <div className="lg:hidden pt-6 md:pt-8 px-4 col-span-6 row-start-2 h-full flex flex-col items-center justify-start overflow-hidden relative">
            <div className="w-full max-w-md mx-auto relative">
              <AnimatePresence initial={false} custom={currentIndex}>
                <motion.div
                  key={currentIndex}
                  custom={currentIndex}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                  className="flex flex-col items-start w-full"
                >
                  <div className="w-full flex items-center justify-start mb-3 md:mb-4">
                    <Image
                      src={items[currentIndex].logo}
                      alt={`logo-${currentIndex + 1}`}
                      width={240}
                      height={120}
                      className="h-auto max-h-[60px] sm:max-h-[70px] md:max-h-[80px] w-auto max-w-[80px] sm:max-w-[100px] md:max-w-[120px] object-contain"
                      priority={currentIndex === 0}
                    />
                  </div>

                  <p
                    className="text-[#C6C4C4] whitespace-pre-line text-sm sm:text-base"
                    style={{
                      lineHeight: 1.6,
                    }}
                  >
                    {items[currentIndex].text}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navegação */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handlePrev();
                }}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                aria-label="Item anterior"
              >
                <ChevronLeft className="w-5 h-5 text-[#C6C4C4]" />
              </button>

              {/* Indicadores */}
              <div className="flex gap-2">
                {items.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentIndex(idx);
                    }}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === currentIndex
                        ? "bg-[#C6C4C4] w-6"
                        : "bg-[#C6C4C4]/30"
                    }`}
                    aria-label={`Ir para item ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleNext();
                }}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                aria-label="Próximo item"
              >
                <ChevronRight className="w-5 h-5 text-[#C6C4C4]" />
              </button>
            </div>
          </div>
        </GridContainer>

        {/* Callout segue o mouse */}
        <motion.div
          variants={itemFadeUp}
          className="pointer-events-none absolute z-50"
          style={{
            left: mousePosition.x,
            top: mousePosition.y,
            transform: "translate(-50%, -50%)",
          }}
        >
          <View />
        </motion.div>
      </motion.div>
    </Link>
  );
}
