"use client";
import { useDividers } from "@/contexts/DividersContext";
import { ElementType, ReactNode, useLayoutEffect, useRef } from "react";

type Variant = "primary" | "secondary";

interface SectionProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  id?: string;
  as?: ElementType;
}

export default function Section({
  children,
  variant = "primary",
  className = "snap",
  id,
  as: Component = "section",
}: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { setVariant } = useDividers();

  useLayoutEffect(() => {
    const checkInitialVisibility = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const isMobile = window.innerWidth < 768;
      const threshold = isMobile ? 0.3 : 0.5;

      const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
      const intersectionRatio = visibleHeight / rect.height;

      if (intersectionRatio >= threshold) {
        setVariant(variant);
      }
    };

    checkInitialVisibility();

    // Armazena o último ratio para detectar direção do scroll
    let lastRatio = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const isMobile = window.innerWidth < 768;
          const threshold = isMobile ? 0.3 : 0.5;
          const currentRatio = entry.intersectionRatio;

          if (entry.isIntersecting) {
            // Atualiza se atingiu o threshold normal
            if (currentRatio >= threshold) {
              setVariant(variant);
            }
            // OU se está ficando mais visível (scrolling back) e já tem pelo menos 10% visível
            else if (currentRatio > lastRatio && currentRatio > 0.1) {
              setVariant(variant);
            }
          }

          lastRatio = currentRatio;
        });
      },
      {
        threshold: [0, 0.1, 0.25, 0.3, 0.5, 0.75, 1],
        rootMargin: "-20% 0px -20% 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [variant, setVariant]);

  // // Log para investigar renderização
  // console.log('[Section] Render', { className, variant, id, width: typeof window !== 'undefined' ? window.innerWidth : 'ssr' });

  // // Adiciona fundo vermelho para investigação visual
  // const debugStyle = {
  //   background: 'red',
  //   opacity: 0.2,
  // };

  return (
    <Component ref={sectionRef} className={className} id={id}>
      {children}
    </Component>
  );
}
