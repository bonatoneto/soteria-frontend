"use client";

import { cubicBezier, motion, type Easing } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode[] | React.ReactNode;
  duration?: number;
  ease?: Easing | Easing[] | [number, number, number, number];
  className?: string;
  onIndexChange?: (index: number) => void;
  onScrollToIndexReady?: (scrollToIndex: (index: number) => void) => void;
  activeIndex?: number; // controlled index
};

export default function FullpageScroller({
  children,
  duration = 0.8,
  ease = [0.22, 1, 0.36, 1],
  onIndexChange,
  onScrollToIndexReady,
  className = "",
  activeIndex,
}: Props) {
  const slides = Array.isArray(children) ? children : [children];
  const [internalIndex, setInternalIndex] = useState(0);
  const animatingRef = useRef(false);
  const touchStartY = useRef<number | null>(null);

  // Use controlled index if provided, else internal state
  const index = typeof activeIndex === "number" ? activeIndex : internalIndex;

  // 🔥 NOVO: ref para controlar se o scroll está bloqueado
  const scrollBlockedRef = useRef(false);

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
      if (typeof activeIndex === "number") {
        // Controlled: just call onIndexChange
        onIndexChange?.(target);
      } else {
        // Uncontrolled: update internal state
        setInternalIndex(target);
        onIndexChange?.(target);
      }
      setTimeout(() => (animatingRef.current = false), duration * 1000 + 60);
    },
    [index, duration, slides.length, onIndexChange, clamp, activeIndex]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  const onWheel = (e: React.WheelEvent) => {
    // 🔥 NOVO: se o scroll está bloqueado, não faz nada
    if (scrollBlockedRef.current) return;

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
    // 🔥 NOVO: se o scroll está bloqueado, não previne o comportamento padrão
    if (scrollBlockedRef.current) return;
    e.preventDefault();
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    // 🔥 NOVO: se o scroll está bloqueado, não faz nada
    if (scrollBlockedRef.current) return;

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

  useEffect(() => {
    if (onScrollToIndexReady) {
      onScrollToIndexReady(goTo);
    }
  }, [goTo, onScrollToIndexReady]);

  // 🔥 NOVO: expõe funções para bloquear/desbloquear o scroll via evento customizado
  useEffect(() => {
    const handleBlockScroll = () => {
      scrollBlockedRef.current = true;
    };

    const handleUnblockScroll = () => {
      scrollBlockedRef.current = false;
    };

    window.addEventListener("fullpage:block-scroll", handleBlockScroll);
    window.addEventListener("fullpage:unblock-scroll", handleUnblockScroll);

    return () => {
      window.removeEventListener("fullpage:block-scroll", handleBlockScroll);
      window.removeEventListener(
        "fullpage:unblock-scroll",
        handleUnblockScroll
      );
    };
  }, []);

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
        animate={{ y: `-${index * 100}dvh` }}
        transition={{ duration, ease: resolvedEase }}
        style={{ willChange: "transform" }}
      >
        {slides.map((slide, i) => (
          <div key={i} className="h-dvh w-full">
            {slide}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
