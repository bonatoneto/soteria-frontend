/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
import type { ClientApresentationProps } from "@/components/HomeSections/ClientApresentation";
import View from "@/components/CasesPreview/View";
import { useDividers } from "@/contexts/DividersContext";
import { AnimatePresence, cubicBezier, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type ClientsHorizontalProps = {
  clients: ClientApresentationProps[];
  isActive?: boolean;
};

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

const textVariants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 80 : -80,
    opacity: 0,
    filter: "blur(6px)",
    position: "absolute" as const,
  }),
  center: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    position: "relative" as const,
    transition: { duration: 0.8, ease: easeExpo },
  },
  exit: (direction: number) => ({
    y: direction > 0 ? -80 : 80,
    opacity: 0,
    filter: "blur(6px)",
    position: "absolute" as const,
    transition: { duration: 0.8, ease: easeExpo },
  }),
};

const slideVariants = {
  enter: (direction: number) => ({
    y: direction > 0 ? "100%" : "-100%",
  }),
  center: {
    y: "0%",
    transition: { duration: 0.8, ease: easeExpo },
  },
  exit: (direction: number) => ({
    y: direction > 0 ? "-100%" : "100%",
    transition: { duration: 0.8, ease: easeExpo },
  }),
};

export default function ClientsHorizontal({
  clients,
  isActive = false,
}: ClientsHorizontalProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isMobile, setIsMobile] = useState(false);
  const animatingRef = useRef(false);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const swipeIntent = useRef<"none" | "horizontal" | "vertical">("none");

  const totalSlides = clients.length;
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
      }, 850);
    },
    [clamp, index]
  );

  // Bloqueia o FullpageScroller quando este componente está ativo
  useEffect(() => {
    if (!isActive) {
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
      return;
    }

    window.dispatchEvent(new Event("fullpage:block-scroll"));

    return () => {
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
    };
  }, [isActive]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const handleChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!isActive) return;
    if (animatingRef.current) return;

    const delta = e.deltaY || e.deltaX || 0;
    if (Math.abs(delta) < 50) return;

    const dir = delta > 0 ? 1 : -1;
    const canGoNext = index < lastIndex;
    const canGoPrev = index > 0;

    if (dir > 0 && canGoNext) {
      e.preventDefault();
      e.stopPropagation();
      goTo(index + 1);
      return;
    }

    if (dir < 0 && canGoPrev) {
      e.preventDefault();
      e.stopPropagation();
      goTo(index - 1);
      return;
    }

    window.dispatchEvent(new Event("fullpage:unblock-scroll"));
  };

  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (!isActive) return;
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
      swipeIntent.current = "none";
    },
    [isActive]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (
        touchStartX.current === null ||
        touchStartY.current === null ||
        animatingRef.current
      ) {
        return;
      }

      const deltaX = e.touches[0].clientX - touchStartX.current;
      const deltaY = e.touches[0].clientY - touchStartY.current;
      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);

      if (swipeIntent.current === "none") {
        const prefersVertical = absY > absX && absY > 20;
        if (prefersVertical) swipeIntent.current = "vertical";
      }

      if (swipeIntent.current !== "none") {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    [isMobile]
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (
        touchStartX.current === null ||
        touchStartY.current === null ||
        animatingRef.current
      ) {
        return;
      }

      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;

      const deltaX = touchStartX.current - touchEndX;
      const deltaY = touchStartY.current - touchEndY;
      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);

      const verticalSwipe = absY > absX && absY > 50;

      if (verticalSwipe) {
        const canGoNext = index < lastIndex;
        const canGoPrev = index > 0;
        const forward = deltaY > 0;
        const shouldNavigate =
          (forward && canGoNext) || (!forward && canGoPrev);

        if (shouldNavigate) {
          e.preventDefault();
          e.stopPropagation();
          forward ? goTo(index + 1) : goTo(index - 1);
        } else {
          window.dispatchEvent(new Event("fullpage:unblock-scroll"));
        }
      }

      touchStartX.current = null;
      touchStartY.current = null;
      swipeIntent.current = "none";
    },
    [index, lastIndex, goTo, isMobile]
  );

  // Quando o índice muda, rebloqueia o scroll se não estiver nos extremos
  useEffect(() => {
    if (!isActive) return;
    if (index > 0 && index < lastIndex) {
      window.dispatchEvent(new Event("fullpage:block-scroll"));
    }
  }, [index, lastIndex, isActive]);

  const current = clients[index] ?? clients[0];

  return (
    <>
      {/* Desktop version - with View cursor */}
      <div className="hidden lg:block h-full w-full">
        <div
          className="h-full w-full overflow-hidden"
          data-show-view-cursor="true"
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.div
              key={current?.uid}
              className="h-full w-full"
              variants={slideVariants}
              custom={direction}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <Link
                href={`/cases/${current?.uid}`}
                className="cursor-none block h-full"
              >
              <GridContainer
                rows={2}
                cols={12}
                textMiddle={false}
                coverType="image"
                cover={current?.overviewCover?.url}
                coverOpacity={1}
                animateCover={false}
                coverKey={current?.uid}
                noCoverTransition={true}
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
                        className={`text-[3.75rem] w-full leading-[100%] md:text-lg-title md:leading-lg-title relative ${
                          current?.uid === "gazin" ? "lg:-ml-[0.4rem]" : ""
                        }`}
                      >
                        {current?.name}
                      </motion.h3>
                    </AnimatePresence>
                  </div>
                </GridItem>

                <GridItem
                  className="lg:mb-3.5 items-center justify-end
              col-start-9 row-start-1 col-span-12
              md:col-start-10
              lg:col-start-10 lg:col-span-8
              xl:col-start-9 xl:col-span-3 xl:justify-start"
                >
                  <div className="relative">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.h3
                        key={current?.uid}
                        variants={textVariants}
                        custom={direction}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="text-rp-text leading-rp-text whitespace-nowrap text-end lg:text-start"
                      >
                        {current?.case.name}
                      </motion.h3>
                    </AnimatePresence>
                  </div>
                </GridItem>

                <GridItem
                  className="h-full flex items-center
              col-start-1 row-start-2 col-span-9
              md:col-start-1
              lg:col-start-2 lg:col-span-8
              xl:col-start-9 xl:col-span-3"
                >
                  <div className="relative">
                    <AnimatePresence mode="wait" custom={direction}>
                      {current?.descriptionLines ? (
                        <motion.div
                          key={(current?.uid ?? "") + "-desc-lines"}
                          variants={textVariants}
                          custom={direction}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          className="text-rp-text leading-rp-text mb-10"
                        >
                          {current.descriptionLines.map((line, idx) => (
                            <p key={idx} className="m-0">
                              {line}
                            </p>
                          ))}
                        </motion.div>
                      ) : (
                        <motion.p
                          key={(current?.uid ?? "") + "-desc"}
                          variants={textVariants}
                          custom={direction}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          className="text-rp-text leading-rp-text mb-10"
                        >
                          {current?.overview}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </GridItem>
              </GridContainer>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
        {isActive && <View />}
      </div>

      {/* Mobile version - with "ver case" button */}
      <div className="block lg:hidden h-full w-full">
        <div
          className="h-full w-full overflow-hidden"
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.div
              key={current?.uid}
              className="h-full w-full"
              variants={slideVariants}
              custom={direction}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <GridContainer
                rows={2}
                cols={12}
                textMiddle={false}
                coverType="image"
                cover={current?.overviewCover?.url}
                coverOpacity={0.6}
                animateCover={false}
                coverKey={current?.uid}
                noCoverTransition={true}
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
                        className="text-[3.75rem] w-full leading-[100%] md:text-lg-title md:leading-lg-title relative"
                      >
                        {current?.name}
                      </motion.h3>
                    </AnimatePresence>
                  </div>
                </GridItem>

                <GridItem
                  rowStart={2}
                  colStart={1}
                  colEnd={9}
                  className="flex h-full items-center"
                >
                  <div className="relative w-full">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={current?.uid}
                        variants={textVariants}
                        custom={direction}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="flex flex-col gap-3 mb-[5%]"
                      >
                        <p className="text-xs leading-sm-text">
                          {current?.overview}
                        </p>
                        <Link
                          href={`/cases/${current?.uid}`}
                          className="flex items-center w-fit gap-2 px-0 text-base"
                        >
                          ver case
                          <Image
                            src="/assets/icons/top-right-arrow.svg"
                            alt="Top right arrow"
                            width={12}
                            height={12}
                          />
                        </Link>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </GridItem>
              </GridContainer>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
