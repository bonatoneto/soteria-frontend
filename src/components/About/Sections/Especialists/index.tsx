/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import EspecialistPreview from "./EspecialistPreview";
import Section from "@/components/Section";
import { BlocksContent } from "@strapi/blocks-react-renderer";
import { AnimatePresence, cubicBezier, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type EspecialistItem = {
  uid: string;
  title: string;
  text: BlocksContent;
  cover: string;
  linkLinkedin?: string;
};

type EspecialistsProps = {
  especialists: EspecialistItem[];
  isActive?: boolean;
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

export default function Especialists({ especialists, isActive = false }: EspecialistsProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isMobile, setIsMobile] = useState(false);
  const animatingRef = useRef(false);

  const lastIndex = especialists.length - 1;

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

  // Bloqueia o FullpageScroller quando este componente está ativo
  useEffect(() => {
    if (isActive) {
      window.dispatchEvent(new Event("fullpage:block-scroll"));
    } else {
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
      // Reseta para o primeiro slide quando sai da seção com delay para garantir transição suave
      const timer = setTimeout(() => {
        setIndex(0);
        setDirection(1);
        animatingRef.current = false;
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const handleChange = (event: MediaQueryListEvent) =>
      setIsMobile(event.matches);

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!isActive) return;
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
      // no último slide, desbloqueia o FullpageScroller e deixa ele assumir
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
      // no primeiro slide, desbloqueia o FullpageScroller e deixa ele assumir
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
      return;
    }
  };

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (!isActive) return;
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
    },
    [isActive]
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (!isActive) return;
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

      const isVerticalSwipe =
        Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 50;
      const isHorizontalSwipe =
        Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50;
      const shouldHandleVertical = isMobile && isVerticalSwipe;
      const shouldHandleHorizontal = !isMobile && isHorizontalSwipe;

      if (shouldHandleVertical || shouldHandleHorizontal) {
        const canGoNext = index < lastIndex;
        const canGoPrev = index > 0;

        const goForward = shouldHandleVertical ? deltaY > 0 : deltaX > 0;
        const shouldNavigate =
          (goForward && canGoNext) || (!goForward && canGoPrev);

        if (shouldNavigate) {
          e.preventDefault();
          e.stopPropagation();
          goForward ? goTo(index + 1) : goTo(index - 1);
        } else {
          window.dispatchEvent(new Event("fullpage:unblock-scroll"));
        }
      }

      touchStartX.current = null;
      touchStartY.current = null;
    },
    [index, lastIndex, goTo, isMobile, isActive]
  );

  // Quando o índice muda, rebloqueia o scroll se não estiver nos extremos
  useEffect(() => {
    if (index > 0 && index < lastIndex) {
      window.dispatchEvent(new Event("fullpage:block-scroll"));
    }
  }, [index, lastIndex]);

  const especialistSlide = especialists[index];

  return (
    <div
      className="h-full w-full overflow-hidden"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence mode="popLayout" custom={direction}>
        <motion.div
          key={especialistSlide?.uid}
          className="h-full w-full"
          variants={slideVariants}
          custom={direction}
          initial="enter"
          animate="center"
          exit="exit"
        >
          <Section variant="secondary">
            <EspecialistPreview
              title={especialistSlide.title}
              text={especialistSlide.text}
              cover={especialistSlide.cover}
              uid={especialistSlide.uid}
              linkLinkedin={especialistSlide.linkLinkedin}
            />
          </Section>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
