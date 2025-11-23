"use client";

import gsap from "gsap";
import { ReactNode, useEffect, useRef } from "react";

interface Props {
  children: ReactNode[];
}

export default function OpacityTransitionPolygon({ children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isTransitioning = useRef(false);
  const currentIndexRef = useRef(0);

  // Bloqueia o FullpageScroller quando não estamos nas bordas
  const blockFullpageScroll = () => {
    window.dispatchEvent(new CustomEvent("fullpage:block-scroll"));
  };

  const unblockFullpageScroll = () => {
    window.dispatchEvent(new CustomEvent("fullpage:unblock-scroll"));
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let lastWheelTime = 0;
    const wheelCooldown = 100;
    const deltaThreshold = 50;

    // Touch handling
    let touchStartY = 0;
    let touchStartTime = 0;
    const touchThreshold = 50;

    const handleTouchStart = (e: TouchEvent) => {
      if (isTransitioning.current) return;
      touchStartY = e.touches[0].clientY;
      touchStartTime = Date.now();
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (isTransitioning.current) {
        e.preventDefault();
        return;
      }

      const currentIndex = currentIndexRef.current;
      const atFirst = currentIndex === 0;
      const atLast = currentIndex === children.length - 1;

      const deltaY = touchStartY - e.touches[0].clientY;
      const direction = deltaY > 0 ? 1 : -1;

      // Só deixa o evento passar se estiver na borda E tentando sair
      // E o swipe já passou do threshold (para evitar propagação prematura)
      const shouldPassThrough =
        ((atFirst && direction < 0) || (atLast && direction > 0)) &&
        Math.abs(deltaY) > touchThreshold;

      if (shouldPassThrough) {
        return;
      }

      // Previne o scroll nativo em todos os outros casos
      e.preventDefault();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isTransitioning.current) return;

      const touchEndY = e.changedTouches[0].clientY;
      const deltaY = touchStartY - touchEndY;
      const touchDuration = Date.now() - touchStartTime;

      // Verifica se o swipe é suficiente (distância ou velocidade)
      const isValidSwipe =
        Math.abs(deltaY) > touchThreshold ||
        (Math.abs(deltaY) > 30 && touchDuration < 300);

      if (!isValidSwipe) return;

      const currentIndex = currentIndexRef.current;
      const atFirst = currentIndex === 0;
      const atLast = currentIndex === children.length - 1;

      const direction = deltaY > 0 ? 1 : -1;

      // Nas bordas, desbloqueia o FullpageScroller e deixa o evento subir
      if ((atFirst && direction < 0) || (atLast && direction > 0)) {
        unblockFullpageScroll();
        return;
      }

      const nextIndex = currentIndex + direction;

      if (nextIndex < 0 || nextIndex >= children.length) return;

      isTransitioning.current = true;
      performTransition(nextIndex);
    };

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

      // Nas bordas, desbloqueia e deixa o evento subir para o FullpageScroller
      if ((atFirst && direction < 0) || (atLast && direction > 0)) {
        unblockFullpageScroll();
        return; // não preventDefault/stopPropagation aqui
      }

      // No miolo, controlamos a transição e bloqueamos o scroll nativo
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

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    container.addEventListener("touchmove", handleTouchMove, { passive: false });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
      // Desbloqueia quando o componente é desmontado
      unblockFullpageScroll();
    };
  }, [children.length]);

  // Bloqueia quando a seção fica visível, desbloqueia quando sai
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && children.length > 1) {
            // Seção visível - bloqueia o FullpageScroller
            blockFullpageScroll();
          } else if (!entry.isIntersecting) {
            // Seção não visível - desbloqueia
            unblockFullpageScroll();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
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
