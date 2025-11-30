"use client";

import gsap from "gsap";
import { cloneElement, isValidElement, ReactElement, ReactNode, useEffect, useRef, useState } from "react";

interface Props {
  children: ReactNode[];
}

export default function OpacityTransitionPolygon({ children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isTransitioning = useRef(false);
  const currentIndexRef = useRef(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(0);
  const [hasCompletedOnce, setHasCompletedOnce] = useState(false);
  const hasEnteredOnce = useRef(false);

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

    // Se já completou uma vez, não faz nada (permite navegação livre)
    if (hasCompletedOnce) return;

    let lastWheelTime = 0;
    const wheelCooldown = 100;
    const deltaThreshold = 50;

    // Touch handling
    let touchStartY = 0;
    let touchStartTime = 0;
    const touchThreshold = 50;

    const handleTouchStart = (e: TouchEvent) => {
      if (hasCompletedOnce) return;
      if (isTransitioning.current) return;
      touchStartY = e.touches[0].clientY;
      touchStartTime = Date.now();
    };

    const handleTouchMove = (e: TouchEvent) => {
      // Se já completou, deixa o FullpageScroller controlar
      if (hasCompletedOnce) {
        return;
      }

      const currentIndex = currentIndexRef.current;
      const atFirst = currentIndex === 0;
      const touchCurrentY = e.touches[0].clientY;
      const deltaY = touchStartY - touchCurrentY;

      // Se está no primeiro e tenta voltar (swipe para baixo), permite
      if (atFirst && deltaY < -30) {
        return;
      }

      // Para todos os outros casos durante a transição ou navegação interna, previne
      e.preventDefault();
      e.stopPropagation();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (hasCompletedOnce) return;
      if (isTransitioning.current) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      const touchEndY = e.changedTouches[0].clientY;
      const deltaY = touchStartY - touchEndY;
      const touchDuration = Date.now() - touchStartTime;

      // Verifica se o swipe é suficiente (distância ou velocidade)
      const isValidSwipe =
        Math.abs(deltaY) > touchThreshold ||
        (Math.abs(deltaY) > 30 && touchDuration < 300);

      if (!isValidSwipe) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      const currentIndex = currentIndexRef.current;
      const atFirst = currentIndex === 0;
      const atLast = currentIndex === children.length - 1;

      // deltaY negativo = swipe para baixo (voltar)
      // deltaY positivo = swipe para cima (avançar)
      const direction = deltaY > 0 ? 1 : -1;

      // Se está no primeiro step e swipe para baixo (voltar), permite sair
      if (atFirst && deltaY < 0) {
        unblockFullpageScroll();
        // Não previne, deixa o FullpageScroller controlar
        return;
      }

      // Se está no último e tenta avançar, completa e desbloqueia
      if (atLast && direction > 0) {
        e.preventDefault();
        e.stopPropagation();
        setHasCompletedOnce(true);
        unblockFullpageScroll();
        return;
      }

      const nextIndex = currentIndex + direction;

      if (nextIndex < 0 || nextIndex >= children.length) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      // Atualiza nextIndex IMEDIATAMENTE
      setNextIndex(nextIndex);

      isTransitioning.current = true;
      blockFullpageScroll();
      performTransition(nextIndex);
    };

    const handleWheel = (e: WheelEvent) => {
      // Se já completou, deixa o FullpageScroller controlar
      if (hasCompletedOnce) {
        return;
      }

      const currentIndex = currentIndexRef.current;
      const atFirst = currentIndex === 0;
      const atLast = currentIndex === children.length - 1;

      const direction = e.deltaY > 0 ? 1 : -1;

      // Se está no primeiro step e tenta voltar, permite sair para seção anterior
      if (atFirst && direction < 0) {
        unblockFullpageScroll();
        // Não previne o evento, deixa o FullpageScroller controlar
        return;
      }

      // Para todos os outros casos, previne o scroll padrão
      e.preventDefault();
      e.stopPropagation();

      // Se já está em transição, não faz nada
      if (isTransitioning.current) {
        return;
      }

      // Se está no último e tenta avançar, completa e desbloqueia
      if (atLast && direction > 0) {
        setHasCompletedOnce(true);
        unblockFullpageScroll();
        return;
      }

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

      // Atualiza nextIndex IMEDIATAMENTE para que o scale comece a mudar
      setNextIndex(nextIndex);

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

      // Preparar o próximo slide (mantemos display:block para evitar repaints)
      gsap.set(nextEl, { opacity: 0, zIndex: 2, pointerEvents: "none" });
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
        // Após a animação, deixamos o elemento visível mas invisível ao ponteiro
        gsap.set(currentEl, { pointerEvents: "none", zIndex: 1 });
      } else {
        // No caso do último, mantemos opacidade como estava e desativamos ponteiros
        gsap.set(currentEl, { zIndex: 1, pointerEvents: "none" });
      }

      await Promise.all(animations);

      // Evita alterar `display` para não forçar reflow/repaint — mantemos block e controlamos via opacity/pointerEvents
      if (!goingToLast) {
        gsap.set(currentEl, { display: "block", zIndex: 1 });
      }

      currentIndexRef.current = nextIndex;
      setCurrentIndex(nextIndex);
      isTransitioning.current = false;

      // Se chegou no último step, marca como completado e desbloqueia
      if (nextIndex === children.length - 1) {
        setHasCompletedOnce(true);
        unblockFullpageScroll();
      }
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
    };
  }, [children.length, hasCompletedOnce]);

  // Bloqueia quando a seção fica visível pela primeira vez
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && children.length > 1) {
            if (!hasCompletedOnce) {
              // Não completou ainda - SEMPRE bloqueia quando visível
              hasEnteredOnce.current = true;
              blockFullpageScroll();
            }
          }
          // Não desbloqueia ao sair da seção se ainda não completou
          // O desbloqueio só acontece quando hasCompletedOnce se torna true
        });
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
      // Só desbloqueia na desmontagem se já completou
      if (hasCompletedOnce) {
        unblockFullpageScroll();
      }
    };
  }, [children.length, hasCompletedOnce]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100dvh",
        overflow: "hidden",
        pointerEvents: "auto",
        touchAction: hasCompletedOnce ? "auto" : "none",
        WebkitOverflowScrolling: "touch",
      }}
    >
      {children.map((child, index) => {
        // Clona o child e passa o currentIndex e nextIndex como props
        const childWithProps = isValidElement(child)
          ? cloneElement(child as ReactElement<{
              index?: number;
              currentIndex?: number;
              nextIndex?: number;
            }>, {
              index,
              currentIndex,
              nextIndex,
            })
          : child;

        return (
          <div
            key={index}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
                // Sempre mantemos display block para evitar repaints; controlamos visibilidade por opacity e pointerEvents
                opacity: hasCompletedOnce
                  ? index === children.length - 1
                    ? 1
                    : 0
                  : index === 0
                    ? 1
                    : 0,
                display: "block",
                pointerEvents: hasCompletedOnce
                  ? index === children.length - 1
                    ? "auto"
                    : "none"
                  : index === 0
                    ? "auto"
                    : "none",
              willChange: "opacity, transform",
                transformStyle: "preserve-3d",
                WebkitBackfaceVisibility: "hidden",
                backfaceVisibility: "hidden",
              touchAction: hasCompletedOnce ? "auto" : "none",
            }}
          >
            {childWithProps}
          </div>
        );
      })}
    </div>
  );
}

