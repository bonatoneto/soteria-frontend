"use client";

import { useCallback, useRef, useState } from "react";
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

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (animatingRef.current) return;

    const delta = e.deltaY || e.deltaX || 0;
    if (Math.abs(delta) < 50) return;

    const dir = delta > 0 ? 1 : -1;
    const canGoNext = index < lastIndex;
    const canGoPrev = index > 0;

    if (dir > 0) {
      if (canGoNext) {
        e.preventDefault();
        e.stopPropagation();
        goTo(index + 1);
        return;
      }
      return;
    }

    if (dir < 0) {
      if (canGoPrev) {
        e.preventDefault();
        e.stopPropagation();
        goTo(index - 1);
        return;
      }
      return;
    }
  };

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
                <h3 className="text-[14.815vh] leading-[14.815vh]">Drivers</h3>
              </GridItem>

              <GridItem
                rowStart={2}
                colSpan={3}
                colStart={9}
                className="h-full flex items-center"
              >
                <p>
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
