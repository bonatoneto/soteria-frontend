"use client";

import gsap from "gsap";
import { ReactNode, useEffect, useRef } from "react";

interface Props {
  children: ReactNode[];
}

export default function OpacityTransitionEspecialists({ children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isTransitioning = useRef(false);
  const currentIndexRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let lastWheelTime = 0;
    const wheelCooldown = 100;
    const deltaThreshold = 50;

    const handleWheel = (e: WheelEvent) => {
      // Se já está em transição, bloqueia TUDO
      if (isTransitioning.current) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      const currentIndex = currentIndexRef.current;
      const atFirst = currentIndex === 0;
      const atLast = currentIndex === children.length - 1;

      const direction = e.deltaY > 0 ? 1 : -1;

      // 🔑 nas bordas, deixe o evento subir para o FullpageScroller
      if ((atFirst && direction < 0) || (atLast && direction > 0)) {
        return; // não preventDefault/stopPropagation aqui
      }

      // no miolo, controlamos a transição e bloqueamos o scroll nativo
      e.preventDefault();
      e.stopPropagation();

      // Verifica se o delta é suficiente
      if (Math.abs(e.deltaY) < deltaThreshold) {
        return;
      }

      // Cooldown entre eventos
      const now = Date.now();
      if (now - lastWheelTime < wheelCooldown) {
        return;
      }
      lastWheelTime = now;

      // Calcula o próximo índice
      const nextIndex = currentIndex + direction;

      // Valida o próximo índice
      if (nextIndex < 0 || nextIndex >= children.length) return;

      // Marca como transitando IMEDIATAMENTE
      isTransitioning.current = true;
      performTransition(nextIndex);
    };

    const performTransition = async (nextIndex: number) => {
      const currentIndex = currentIndexRef.current;

      const elements = container.children as unknown as HTMLElement[];
      const currentEl = elements[currentIndex] as HTMLElement;
      const nextEl = elements[nextIndex] as HTMLElement;

      const nextTexts = nextEl.querySelectorAll("h1, h2, h3, p, .text-content");
      const currentTexts = currentEl.querySelectorAll(
        "h1, h2, h3, p, .text-content"
      );

      gsap.set(nextEl, { opacity: 0, display: "block", zIndex: 2 });
      gsap.set(nextTexts, { scale: 0.85, opacity: 0, y: 20 });

      await Promise.all([
        gsap.to(currentTexts, {
          scale: 0.85,
          opacity: 0,
          y: -20,
          duration: 0.8,
          ease: "power2.inOut",
          stagger: 0.05,
        }),
        gsap.to(currentEl, { opacity: 0, duration: 0.8, ease: "power2.inOut" }),
        gsap.to(nextEl, { opacity: 1, duration: 0.8, ease: "power2.inOut" }),
        gsap.to(nextTexts, {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.05,
        }),
      ]);

      gsap.set(currentEl, { display: "none", zIndex: 1 });
      currentIndexRef.current = nextIndex;
      isTransitioning.current = false;
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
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
      }}
      // Handler vazio para evitar propagação inesperada
      onWheel={() => {}}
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
