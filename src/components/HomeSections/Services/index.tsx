/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, cubicBezier } from "framer-motion";
import GridContainer, { GridItem } from "@/components/GridContainer";

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: "0%",
    opacity: 1,
    transition: { duration: 0.7, ease: easeExpo },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0,
    transition: { duration: 0.7, ease: easeExpo },
  }),
};

export default function Services() {
  const [index, setIndex] = useState(0); // 0 = texto, 1 = círculo
  const [direction, setDirection] = useState<1 | -1>(1);

  // 0 = nada, 1 = primeiro trecho, 2 = mais trecho, 3 = círculo completo
  const [circlePhase, setCirclePhase] = useState<0 | 1 | 2 | 3>(0);

  const animatingRef = useRef(false);

  // 🔥 NOVO: ref para controlar cooldown entre mudanças de fase do círculo
  const phaseTransitioningRef = useRef(false);

  const totalSlides = 1;
  const lastIndex = totalSlides - 1;

  const clamp = useCallback(
    (v: number) => Math.max(0, Math.min(v, lastIndex)),
    [lastIndex]
  );

  const goTo = useCallback(
    (next: number) => {
      if (animatingRef.current) return;
      const target = clamp(next);
      if (target === index) return;

      animatingRef.current = true;
      setDirection(next > index ? 1 : -1);
      setIndex(target);

      setTimeout(() => {
        animatingRef.current = false;
      }, 750);
    },
    [clamp, index]
  );

  // reset do círculo ao sair do slide 1
  useEffect(() => {
    if (index !== 1 && circlePhase !== 0) {
      setCirclePhase(0);
    }
  }, [index, circlePhase]);

  // 🔥 NOVO: bloqueia o FullpageScroller quando este componente está ativo
  useEffect(() => {
    // Bloqueia quando o componente monta
    window.dispatchEvent(new Event("fullpage:block-scroll"));

    return () => {
      // Desbloqueia quando o componente desmonta
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
    };
  }, []);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (animatingRef.current) return;

    const delta = e.deltaY || e.deltaX || 0;
    if (Math.abs(delta) < 50) return; // zona morta

    const dir = delta > 0 ? 1 : -1;
    const isIntroSlide = index === 0;
    const isCircleSlide = index === 1;

    // 🔴 SLIDE 0 – texto "Serviços"
    if (isIntroSlide) {
      const canGoNext = index < lastIndex;
      const canGoPrev = index > 0;

      if (dir > 0 && canGoNext) {
        e.preventDefault();
        e.stopPropagation();
        goTo(index + 1); // vai pro círculo
        return;
      }

      if (dir < 0 && canGoPrev) {
        e.preventDefault();
        e.stopPropagation();
        goTo(index - 1);
        return;
      }

      // 🔥 NOVO: borda → desbloqueia e deixa o FullpageScroller agir
      if (dir < 0) {
        window.dispatchEvent(new Event("fullpage:unblock-scroll"));
      }
      return;
    }

    // 🔵 SLIDE 1 – círculo
    if (isCircleSlide) {
      // scroll pra cima → volta para o slide de texto
      if (dir < 0) {
        e.preventDefault();
        e.stopPropagation();
        setCirclePhase(0);
        goTo(index - 1);
        return;
      }

      // scroll pra baixo → avançar fases do círculo
      if (dir > 0) {
        // 🔥 NOVO: verifica se está em cooldown de transição
        if (phaseTransitioningRef.current) return;

        if (circlePhase === 0) {
          e.preventDefault();
          e.stopPropagation();
          phaseTransitioningRef.current = true;
          setCirclePhase(1);
          // Cooldown de 1.5s para permitir próxima transição
          setTimeout(() => {
            phaseTransitioningRef.current = false;
          }, 1500);
          return;
        }

        if (circlePhase === 1) {
          e.preventDefault();
          e.stopPropagation();
          phaseTransitioningRef.current = true;
          setCirclePhase(2);
          setTimeout(() => {
            phaseTransitioningRef.current = false;
          }, 1500);
          return;
        }

        if (circlePhase === 2) {
          e.preventDefault();
          e.stopPropagation();
          phaseTransitioningRef.current = true;
          setCirclePhase(3);
          setTimeout(() => {
            phaseTransitioningRef.current = false;
          }, 1500);
          return;
        }

        // 🔥 NOVO: fase 3 → já completou a volta, desbloqueia e deixa o evento subir
        window.dispatchEvent(new Event("fullpage:unblock-scroll"));
        return;
      }
    }
  };

  // 🔥 NOVO: rebloqueia quando não está nos extremos ou quando está navegando internamente
  useEffect(() => {
    // Se está no slide de círculo e não completou todas as fases, mantém bloqueado
    if (index === 1 && circlePhase < 3) {
      window.dispatchEvent(new Event("fullpage:block-scroll"));
    }
    // Se está no slide de intro e não está no primeiro índice geral, mantém bloqueado
    if (index === 0 && index > 0) {
      window.dispatchEvent(new Event("fullpage:block-scroll"));
    }
  }, [index, circlePhase]);

  const isIntroSlide = index === 0;

  return (
    <div className="h-full w-full overflow-hidden" onWheel={handleWheel}>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={isIntroSlide ? "services-intro" : "services-circle"}
          className="h-full w-full"
          variants={slideVariants}
          custom={direction}
          initial="enter"
          animate="center"
          exit="exit"
        >
          <GridContainer
            rows={2}
            cols={12}
            textMiddle={false}
            coverType="image"
            cover="/assets/images/bg-services.png"
            coverOpacity={1}
          >
            <GridItem rowStart={1} colSpan={12} colStart={1}>
              <h3 className="text-[clamp(3.75rem,8vw,10rem)] leading-[clamp(3.75rem,8vw,10rem)]">
                Serviços
              </h3>
            </GridItem>
            <GridItem
              className="h-full flex items-center mb-6
                  col-start-1 row-start-2 col-span-8
                  lg:col-start-7 lg:col-span-8
                  xl:col-start-9 xl:col-span-3"
            >
              <p className="text-[clamp(0.75rem,1vw,1.125rem)]">
                Em um mundo de rápidas mudanças, existimos como um ecossistema vivo que se adapta constantemente para reinventar negócios e transformar futuros em realidade.
              </p>
            </GridItem>
          </GridContainer>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
