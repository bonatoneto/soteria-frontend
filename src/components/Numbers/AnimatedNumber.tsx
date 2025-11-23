"use client";

import gsap from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";

interface AnimatedNumberProps {
  value: string;
  className?: string;
  delay?: number;
}

const ANIMATION_DURATION = 2;
const ANIMATION_EASE = "power2.inOut";

export default function AnimatedNumber({
  value,
  className = "",
  delay = 0,
}: AnimatedNumberProps) {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const numbersRef = useRef<HTMLDivElement>(null);

  // Extrai apenas os números do valor
  const numericValue = parseInt(value.replace(/[^\d]/g, ""), 10) || 0;
  const prefix = value.match(/^[^\d]*/)?.[0] || "";
  const suffix = value.match(/[^\d]*$/)?.[0] || "";

  // Gera array de 0 até o valor final
  const numbers = Array.from({ length: numericValue + 1 }, (_, i) => i);

  // Observer para detectar quando o componente está visível
  useEffect(() => {
    const currentContainer = containerRef.current;
    if (!currentContainer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.01, // 👈 Threshold menor para mobile
        rootMargin: "50px", // 👈 Margem extra para detectar antes
      }
    );

    observer.observe(currentContainer);

    return () => observer.disconnect();
  }, []);

  // Normaliza a altura de todos os números
  const normalizeHeights = useCallback(() => {
    if (!numbersRef.current) return;

    Array.from(numbersRef.current.children).forEach((child) => {
      (child as HTMLElement).style.height = `1em`;
    });
  }, []);

  // Animação dos números
  useEffect(() => {
    if (!isVisible || !numbersRef.current) return;

    const timer = setTimeout(() => {
      if (!numbersRef.current) return;

      const firstChild = numbersRef.current.children[0] as HTMLElement;
      if (!firstChild) return;

      const itemHeight = firstChild.offsetHeight;
      const totalDistance = itemHeight * numericValue;

      normalizeHeights();

      gsap.fromTo(
        numbersRef.current,
        { y: 0 },
        {
          y: -totalDistance,
          duration: ANIMATION_DURATION,
          ease: ANIMATION_EASE,
        }
      );
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, numericValue, delay, normalizeHeights]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-block ${className}`}
      style={{
        overflow: "hidden",
        height: "1em",
        lineHeight: 1,
      }}
    >
      <div ref={numbersRef}>
        {numbers.map((num) => (
          <div
            key={num}
            className="flex items-center justify-center"
            style={{
              whiteSpace: "nowrap",
              lineHeight: 1,
              height: "1em",
            }}
          >
            {prefix}
            {num}
            {suffix}
          </div>
        ))}
      </div>
    </div>
  );
}
