"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, cubicBezier } from "framer-motion";
import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";
import Drive from "@/components/Drive";

type DriverItem = {
  uid: string;
  title: string;
  text: string;
};

type DriversProps = {
  drives: DriverItem[];
};

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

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

export default function Drivers({ drives }: DriversProps) {
  const [index, setIndex] = useState(0); // 0 = slide intro
  const [direction, setDirection] = useState<1 | -1>(1);
  const animatingRef = useRef(false);

  const totalSlides = 1 + drives.length;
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

  const isIntroSlide = index === 0;
  const driveSlide = !isIntroSlide ? drives[index - 1] : null;

  return (
    <div className="h-full w-full overflow-hidden" onWheel={handleWheel}>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={isIntroSlide ? "drivers-intro" : driveSlide?.uid}
          className="h-full w-full"
          variants={slideVariants}
          custom={direction}
          initial="enter"
          animate="center"
          exit="exit"
        >
          {/* ========================= */}
          {/*  🔴 SLIDE 0 – SEU LAYOUT  */}
          {/* ========================= */}
          {isIntroSlide ? (
            <GridContainer
              rows={2}
              cols={12}
              textMiddle={false}
              coverType="image"
              cover="/assets/images/bg-drivers.png"
              coverOpacity={1}
            >
              <GridItem rowStart={1} colStart={1} colSpan={2}>
                <h3 className="text-[clamp(3.75rem,8vw,10rem)] leading-[clamp(3.75rem,8vw,9rem)]">
                  Drivers
                </h3>
              </GridItem>

              <GridItem
                className="
                  h-full flex items-center
                  col-start-1 row-start-2 col-span-8 
                  lg:col-start-7 lg:col-span-8
                  xl:col-start-9 xl:col-span-3"
              >
                <p className="text-[clamp(0.75rem,1vw,1.125rem)] mb-12">
                  Os drivers traduzem nossos valores e ações, expressando como
                  fazemos o que fazemos.
                </p>
              </GridItem>
            </GridContainer>
          ) : (
            // =========================
            // 🔵 SLIDES 1..N – DRIVE
            // =========================
            <Drive title={driveSlide!.title} text={driveSlide!.text} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
