"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, cubicBezier } from "framer-motion";
import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";
import type { ClientApresentationProps } from "@/components/HomeSections/ClientApresentation";
import Numbers from "@/components/Numbers";

type ClientsHorizontalProps = {
  clients: ClientApresentationProps[];
};

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

const textVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    filter: "blur(6px)",
    position: "absolute" as const,
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
    position: "relative" as const,
    transition: { duration: 0.7, ease: easeExpo },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
    filter: "blur(6px)",
    position: "absolute" as const,
    transition: { duration: 0.7, ease: easeExpo },
  }),
};

// 👉 animação do SLIDE inteiro (cliente ↔ numbers)
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: "0%",
    opacity: 1,
    transition: { duration: 0.7, ease: easeExpo },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0,
    transition: { duration: 0.7, ease: easeExpo },
  }),
};

export default function ClientsHorizontal({ clients }: ClientsHorizontalProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const animatingRef = useRef(false);

  // 0..clients.length-1 = clientes
  // clients.length = Numbers
  const totalSlides = clients.length + 1;
  const lastIndex = totalSlides - 1;

  const clamp = useCallback(
    (v: number) => Math.max(0, Math.min(v, lastIndex)),
    [lastIndex]
  );

  const goTo = useCallback(
    (next: number) => {
      if (animatingRef.current) return;
      const target = clamp(next);
      if (target === index) return;

      animatingRef.current = true;
      setDirection(next > index ? 1 : -1);
      setIndex(target);

      setTimeout(() => {
        animatingRef.current = false;
      }, 750);
    },
    [clamp, index]
  );

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (animatingRef.current) return;

    const delta = e.deltaY || e.deltaX || 0;
    if (Math.abs(delta) < 50) return; // deadzone

    const dir = delta > 0 ? 1 : -1;
    const canGoNext = index < lastIndex;
    const canGoPrev = index > 0;

    // rolando pra baixo
    if (dir > 0) {
      if (canGoNext) {
        e.preventDefault();
        e.stopPropagation();
        goTo(index + 1);
        return;
      }
      // no último (Numbers) → deixa o FullpageScroller assumir
      return;
    }

    // rolando pra cima
    if (dir < 0) {
      if (canGoPrev) {
        e.preventDefault();
        e.stopPropagation();
        goTo(index - 1);
        return;
      }
      // no primeiro → deixa o FullpageScroller assumir
      return;
    }
  };

  const isNumbersSlide = index === clients.length;
  const current = !isNumbersSlide ? clients[index] ?? clients[0] : null;

  return (
    <div className="h-full w-full overflow-hidden" onWheel={handleWheel}>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={isNumbersSlide ? "numbers-slide" : current?.uid}
          className="h-full w-full"
          variants={slideVariants}
          custom={direction}
          initial="enter"
          animate="center"
          exit="exit"
        >
          {isNumbersSlide ? (
            // 🔵 SLIDE "BY THE NUMBERS" AGORA ENTRA/SÁI NA HORIZONTAL TAMBÉM
            <Numbers
              variant="primary"
              titleContent={{
                title: "By the numbers",
                colSpan: 8,
                rowStart: 1,
                colStart: 1,
              }}
              numbers={[
                {
                  number: "+13",
                  description:
                    "bilhões de reais é o faturamento somado de nossos clientes",
                  colSpan: 1,
                  rowStart: 2,
                  colStart: 3,
                  marginLeft: "ml-8",
                },
                {
                  number: "26",
                  description:
                    "é o número de estados em que nossos clientes estão presentes",
                  colSpan: 1,
                  rowStart: 2,
                  colStart: 5,
                  marginLeft: "ml-2",
                },
                {
                  number: "+15",
                  description:
                    "bilhões de reais é o faturamento somado de nossos clientes",
                  colSpan: 1,
                  rowStart: 2,
                  colStart: 7,
                  marginLeft: "ml-8",
                },
                {
                  number: "10",
                  description: "é o nosso NPS (satisfação de nossos clientes)",
                  colSpan: 1,
                  rowStart: 2,
                  colStart: 9,
                  marginLeft: "ml-7",
                },
              ]}
            />
          ) : (
            // 🟥 SLIDES DOS CLIENTES – mesma estrutura do Drivers
            <GridContainer
              rows={2}
              cols={12}
              textMiddle={false}
              coverType="image"
              cover={current?.coverImage}
              coverOpacity={1}
              animateCover={true}
              coverKey={current?.uid}
            >
              <GridItem rowStart={1} colStart={1} colSpan={2}>
                <div className="relative">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.h3
                      key={current?.uid}
                      variants={textVariants}
                      custom={direction}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="text-[10rem] leading-40"
                    >
                      {current?.title}
                    </motion.h3>
                  </AnimatePresence>
                </div>
              </GridItem>

              <GridItem
                rowStart={2}
                colSpan={3}
                colStart={9}
                className="h-full flex items-center"
              >
                <div className="relative">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.p
                      key={(current?.uid ?? "") + "-desc"}
                      variants={textVariants}
                      custom={direction}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="text-[1.667vh] leading-relaxed"
                    >
                      {current?.description}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </GridItem>
            </GridContainer>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
