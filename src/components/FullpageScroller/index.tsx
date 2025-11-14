"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, cubicBezier, type Easing } from "framer-motion";

type Props = {
  children: React.ReactNode[] | React.ReactNode;
  duration?: number;
  ease?: Easing | Easing[] | [number, number, number, number];
  className?: string;
  onIndexChange?: (index: number) => void;
  onScrollToIndexReady?: (scrollToIndex: (index: number) => void) => void;
};

export default function FullpageScroller({
  children,
  duration = 0.8,
  ease = [0.22, 1, 0.36, 1], // bezier desejado
  onIndexChange,
  onScrollToIndexReady,
  className = "",
}: Props) {
  const slides = Array.isArray(children) ? children : [children];
  const [index, setIndex] = useState(0);
  const animatingRef = useRef(false);
  const touchStartY = useRef<number | null>(null);

  // normaliza: se veio um array [x1,y1,x2,y2], converte para função Easing
  const resolvedEase: Easing | Easing[] =
    Array.isArray(ease) &&
    ease.length === 4 &&
    ease.every((n) => typeof n === "number")
      ? cubicBezier(ease[0], ease[1], ease[2], ease[3])
      : ease;

  const clamp = useCallback(
    (v: number) => Math.max(0, Math.min(v, slides.length - 1)),
    [slides.length]
  );

  const goTo = useCallback(
    (next: number) => {
      if (animatingRef.current) return;
      const target = clamp(next);
      if (target === index) return;
      animatingRef.current = true;
      setIndex(target);
      onIndexChange?.(target); // <— avisa quem está ouvindo
      setTimeout(() => (animatingRef.current = false), duration * 1000 + 60);
    },
    [index, duration, slides.length, onIndexChange, clamp]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  const onWheel = (e: React.WheelEvent) => {
    if (animatingRef.current) return;
    if (Math.abs(e.deltaY) < 20) return;
    e.preventDefault();
    e.stopPropagation();
    e.deltaY > 0 ? next() : prev();
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current == null) return;
    const delta = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(delta) > 40) delta < 0 ? next() : prev();
    touchStartY.current = null;
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (animatingRef.current) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        next();
      }
      if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", handler, { passive: false });
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev]);

  useEffect(() => {
    const original = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = original;
    };
  }, []);

  // Expõe a função goTo via callback
  useEffect(() => {
    if (onScrollToIndexReady) {
      onScrollToIndexReady(goTo);
    }
  }, [goTo, onScrollToIndexReady]);

  return (
    <div
      className={`relative h-dvh w-full overflow-hidden ${className}`}
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <motion.div
        className="h-full w-full"
        animate={{ y: `-${index * 100}vh` }}
        transition={{ duration, ease: resolvedEase }}
        style={{ willChange: "transform" }}
      >
        {slides.map((slide, i) => (
          <section key={i} className="h-dvh w-full">
            {slide}
          </section>
        ))}
      </motion.div>

      {/* <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Ir para seção ${i + 1}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              goTo(i);
            }}
            className={`pointer-events-auto h-2 w-2 rounded-full transition-all ${
              i === index
                ? "scale-125 opacity-100 bg-white"
                : "opacity-50 bg-white/60"
            }`}
          />
        ))}
      </div> */}
    </div>
  );
}
