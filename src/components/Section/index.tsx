"use client";
import { useDividers } from "@/contexts/DividersContext";
import { ElementType, ReactNode, useEffect, useLayoutEffect, useRef } from "react";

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

  // ✅ useLayoutEffect roda ANTES da pintura na tela
  useLayoutEffect(() => {
    // ✅ Define o variant imediatamente se a seção já estiver visível no carregamento
    const checkInitialVisibility = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const isMobile = window.innerWidth < 768;
      const threshold = isMobile ? 0.3 : 0.5;

      // Calcula o intersection ratio manualmente
      const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
      const intersectionRatio = visibleHeight / rect.height;

      if (intersectionRatio >= threshold) {
        setVariant(variant);
      }
    };

    // Verifica visibilidade inicial imediatamente
    checkInitialVisibility();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // On mobile, use a lower threshold to ensure sections update properly
          const isMobile = window.innerWidth < 768;
          const threshold = isMobile ? 0.3 : 0.5;

          if (entry.isIntersecting && entry.intersectionRatio > threshold) {
            setVariant(variant);
          }
        });
      },
      {
        threshold: [0, 0.25, 0.3, 0.5, 0.75, 1],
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

  return (
    <Component ref={sectionRef} className={className} id={id}>
      {children}
    </Component>
  );
}
