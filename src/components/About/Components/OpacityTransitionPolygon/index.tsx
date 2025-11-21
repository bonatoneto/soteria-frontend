"use client";

import gsap from "gsap";
import { ReactNode, useEffect, useRef } from "react";

interface Props {
  children: ReactNode[];
}

export default function OpacityTransitionPolygon({ children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const currentIndexRef = useRef(0);
  const isTransitioning = useRef(false);
  const scrollAccumulator = useRef(0);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const touchStartY = useRef(0);

  // Bloquear scroll do FullpageScroller ao montar
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("fullpage:block-scroll"));

    return () => {
      window.dispatchEvent(new CustomEvent("fullpage:unblock-scroll"));
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const performTransition = async (direction: number) => {
      const currentIndex = currentIndexRef.current;
      const nextIndex = currentIndex + direction;

      if (nextIndex < 0 || nextIndex >= children.length) return;
      if (isTransitioning.current) return;

      isTransitioning.current = true;

      const elements = container.children as unknown as HTMLElement[];
      const currentEl = elements[currentIndex] as HTMLElement;
      const nextEl = elements[nextIndex] as HTMLElement;

      const nextTexts = nextEl.querySelectorAll("h1, h2, h3, p, .text-content");
      const currentTexts = currentEl.querySelectorAll(
        "h1, h2, h3, p, .text-content"
      );

      const goingToLast = nextIndex === children.length - 1;

      // Preparar o próximo slide
      gsap.set(nextEl, { opacity: 0, display: "block", zIndex: 2 });
      gsap.set(nextTexts, { scale: 0.85, opacity: 0, y: 20 });

      const animations: gsap.core.Tween[] = [
        gsap.to(nextEl, { opacity: 1, duration: 0.8, ease: "power2.inOut" }),
        gsap.to(nextTexts, {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.05,
        }),
      ];

      if (!goingToLast) {
        animations.push(
          gsap.to(currentTexts, {
            scale: 0.85,
            opacity: 0,
            y: -20,
            duration: 0.8,
            ease: "power2.inOut",
            stagger: 0.05,
          })
        );
        animations.push(
          gsap.to(currentEl, {
            opacity: 0,
            duration: 0.8,
            ease: "power2.inOut",
          })
        );
      } else {
        gsap.set(currentEl, { zIndex: 1, pointerEvents: "none", opacity: 1 });
      }

      await Promise.all(animations);

      if (!goingToLast) {
        gsap.set(currentEl, { display: "none", zIndex: 1 });
      }

      currentIndexRef.current = nextIndex;
      isTransitioning.current = false;
    };

    const handleWheel = (e: WheelEvent) => {
      const currentIndex = currentIndexRef.current;
      const atFirst = currentIndex === 0;
      const atLast = currentIndex === children.length - 1;

      // Permitir scroll normal se estiver no início/fim - desbloquear FullpageScroller
      if ((atFirst && e.deltaY < 0) || (atLast && e.deltaY > 0)) {
        window.dispatchEvent(new CustomEvent("fullpage:unblock-scroll"));
        return;
      }

      // Bloquear scroll do pai
      window.dispatchEvent(new CustomEvent("fullpage:block-scroll"));

      e.preventDefault();
      e.stopPropagation();

      if (isTransitioning.current) return;

      // Acumular scroll
      scrollAccumulator.current += e.deltaY;

      // Limpar timeout anterior
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }

      // Aguardar para determinar direção final
      scrollTimeout.current = setTimeout(() => {
        if (isTransitioning.current) {
          scrollAccumulator.current = 0;
          return;
        }

        const direction = scrollAccumulator.current > 0 ? 1 : -1;
        scrollAccumulator.current = 0;

        performTransition(direction);
      }, 100);
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const currentIndex = currentIndexRef.current;
      const atFirst = currentIndex === 0;
      const atLast = currentIndex === children.length - 1;

      const touchCurrentY = e.touches[0].clientY;
      const deltaY = touchStartY.current - touchCurrentY;
      const direction = deltaY > 0 ? 1 : -1;

      // Permitir scroll se estiver no início/fim - desbloquear FullpageScroller
      if ((atFirst && direction < 0) || (atLast && direction > 0)) {
        window.dispatchEvent(new CustomEvent("fullpage:unblock-scroll"));
        return;
      }

      // Bloquear scroll do pai
      window.dispatchEvent(new CustomEvent("fullpage:block-scroll"));
      e.preventDefault();
      e.stopPropagation();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const currentIndex = currentIndexRef.current;
      const touchEndY = e.changedTouches[0].clientY;
      const deltaY = touchStartY.current - touchEndY;

      // Mínimo de 50px para considerar como swipe
      if (Math.abs(deltaY) < 50) return;

      const direction = deltaY > 0 ? 1 : -1;
      const atFirst = currentIndex === 0;
      const atLast = currentIndex === children.length - 1;

      // Permitir scroll se estiver no início/fim - desbloquear FullpageScroller
      if ((atFirst && direction < 0) || (atLast && direction > 0)) {
        window.dispatchEvent(new CustomEvent("fullpage:unblock-scroll"));
        return;
      }

      if (isTransitioning.current) return;

      performTransition(direction);
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: false });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, [children.length]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100dvh",
        overflow: "hidden",
        pointerEvents: "auto",
        touchAction: "none",
      }}
    >
      {children.map((child, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            opacity: index === 0 ? 1 : 0,
            display: index === 0 ? "block" : "none",
            willChange: "opacity, transform",
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
