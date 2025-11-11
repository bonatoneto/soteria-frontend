"use client";

import gsap from "gsap";
import { ReactNode, useEffect, useRef, useState } from "react";

interface Props {
  children: ReactNode[]; // aqui você está sempre passando vários TriangleStep, então ok
}

export default function OpacityTransitionPolygon({ children }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isTransitioning = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = async (e: WheelEvent) => {
      const direction = e.deltaY > 0 ? 1 : -1;
      const nextIndex = currentIndex + direction;
      const atFirst = currentIndex === 0;
      const atLast = currentIndex === children.length - 1;

      if ((atFirst && direction < 0) || (atLast && direction > 0)) return;

      e.preventDefault();
      e.stopPropagation();

      if (isTransitioning.current) return;
      if (nextIndex < 0 || nextIndex >= children.length) return;

      isTransitioning.current = true;

      const elements = container.children as unknown as HTMLElement[];
      const currentEl = elements[currentIndex] as HTMLElement;
      const nextEl = elements[nextIndex] as HTMLElement;

      const nextTexts = nextEl.querySelectorAll("h1, h2, h3, p, .text-content");
      const currentTexts = currentEl.querySelectorAll(
        "h1, h2, h3, p, .text-content"
      );

      const goingToLast = nextIndex === children.length - 1;

      // preparar o próximo slide
      gsap.set(nextEl, { opacity: 0, display: "block", zIndex: 2 });
      gsap.set(nextTexts, { scale: 0.85, opacity: 0, y: 20 });

      // timeline: no último passo NÃO fadeamos o current para manter os itens visíveis
      const animations: Array<gsap.core.Tween | Promise<any>> = [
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
        // passos 1→2 e 2→3 (ou 3→2 etc.): comportamento normal (fade-out do atual)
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
        // indo para o último slide (3→4): mantém o atual visível como base
        gsap.set(currentEl, { zIndex: 1, pointerEvents: "none", opacity: 1 });
      }

      await Promise.all(animations);

      // só esconda o anterior quando NÃO for o último passo
      if (!goingToLast) {
        gsap.set(currentEl, { display: "none", zIndex: 1 });
      }

      setCurrentIndex(nextIndex);
      isTransitioning.current = false;
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [children.length, currentIndex]);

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
