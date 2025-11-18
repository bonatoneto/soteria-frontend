"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

  // 🔥 NOVO: bloqueia o FullpageScroller quando este componente está ativo
  useEffect(() => {
    // Bloqueia quando o componente monta
    window.dispatchEvent(new Event("fullpage:block-scroll"));

    return () => {
      // Desbloqueia quando o componente desmonta
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
    };
  }, []);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (animatingRef.current) return;

    const delta = e.deltaY || e.deltaX || 0;
    if (Math.abs(delta) < 50) return;

    const dir = delta > 0 ? 1 : -1;
    const canGoNext = index < lastIndex;
    const canGoPrev = index > 0;

    // rolando pra baixo/direita
    if (dir > 0) {
      if (canGoNext) {
        e.preventDefault();
        e.stopPropagation();
        goTo(index + 1);
        return;
      }
      // 🔥 NOVO: no último slide, desbloqueia o FullpageScroller e deixa ele assumir
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
      return;
    }

    // rolando pra cima/esquerda
    if (dir < 0) {
      if (canGoPrev) {
        e.preventDefault();
        e.stopPropagation();
        goTo(index - 1);
        return;
      }
      // 🔥 NOVO: no primeiro slide, desbloqueia o FullpageScroller e deixa ele assumir
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
      return;
    }
  };

  // 🔥 NOVO: quando o índice muda, rebloqueia o scroll se não estiver nos extremos
  useEffect(() => {
    if (index > 0 && index < lastIndex) {
      window.dispatchEvent(new Event("fullpage:block-scroll"));
    }
  }, [index, lastIndex]);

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
            <Numbers
              variant="primary"
              titleGray={true}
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
                      className="text-[clamp(3.75rem,8vw,10rem)] leading-[clamp(3.75rem,8vw,9rem)]"
                    >
                      {current?.title}
                    </motion.h3>
                  </AnimatePresence>
                </div>
              </GridItem>

              <GridItem
                className="h-full flex items-center
                col-start-1 row-start-2 col-span-12
                md:col-start-1
                lg:col-start-2 lg:col-span-8
                xl:col-start-9 xl:col-span-3"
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
                      className="text-[clamp(0.80rem,1vw,1.125rem)] leading-relaxed mb-10"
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
