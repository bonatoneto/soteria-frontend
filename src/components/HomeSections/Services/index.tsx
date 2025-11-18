"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  cubicBezier,
  useMotionValue,
  useTransform,
} from "framer-motion";
import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";
import Image from "next/image";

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

  // Motion values para animação da seta
  const pathLengthMotionValue = useMotionValue(0);

  const totalSlides = 2;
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

  // 👇 pathLength baseado na fase
  const pathLength =
    circlePhase === 0
      ? 0
      : circlePhase === 1
      ? 0.32
      : circlePhase === 2
      ? 0.64
      : 1; // fase 3 = círculo completo

  // =========================
  //  SETA DENTRO DO SVG - NOVO APPROACH
  // =========================
  const cx = 50;
  const cy = 50;
  const radius = 49.5;
  const baseAngleDeg = 155;

  // Transform para calcular posição da seta DENTRO do SVG
  const arrowPath = useTransform(pathLengthMotionValue, (latest) => {
    if (latest === 0) return "";

    // Offset para mover a seta ligeiramente à frente da linha
    const arrowOffset = 0.006; // agora vai funcionar!
    const arrowPathLength = Math.min(latest + arrowOffset, 1.0);

    const sweepDeg = 360 * arrowPathLength;
    const thetaDeg = baseAngleDeg + sweepDeg;
    const thetaRad = (thetaDeg * Math.PI) / 180;

    // Posição da ponta da seta
    const tipX = cx + radius * Math.cos(thetaRad);
    const tipY = cy + radius * Math.sin(thetaRad);

    // Calcular direção da seta (tangente)
    const tangentAngle = thetaRad + Math.PI / 2;
    const arrowSize = 2;

    // Pontos da base da seta
    const baseX = tipX - arrowSize * Math.cos(tangentAngle);
    const baseY = tipY - arrowSize * Math.sin(tangentAngle);

    const leftX =
      baseX + arrowSize * 0.5 * Math.cos(tangentAngle + Math.PI / 2);
    const leftY =
      baseY + arrowSize * 0.5 * Math.sin(tangentAngle + Math.PI / 2);

    const rightX =
      baseX - arrowSize * 0.5 * Math.cos(tangentAngle + Math.PI / 2);
    const rightY =
      baseY - arrowSize * 0.5 * Math.sin(tangentAngle + Math.PI / 2);

    return `M ${tipX} ${tipY} L ${leftX} ${leftY} L ${rightX} ${rightY} Z`;
  });

  // Visibilidade da seta
  const arrowOpacity = useTransform(pathLengthMotionValue, (latest) => {
    return latest === 0 ? 0 : 1;
  });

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
          {isIntroSlide ? (
            // 🔴 SLIDE 0 – original
            <GridContainer
              rows={2}
              cols={12}
              textMiddle={false}
              coverType="image"
              cover="/assets/images/bg-services.png"
              coverOpacity={1}
            >
              <GridItem rowStart={1} colSpan={12} colStart={1}>
                <h3 className="text-[clamp(3.75rem,8vw,10rem)] leading-[clamp(3.75rem,8vw,9rem)]">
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
                  Com métodos utilizados pelas organizações mais robustas dos
                  nossos dias, como Nestlé, John Deere, Piracanjuba, entre
                  outras.
                </p>
              </GridItem>
            </GridContainer>
          ) : (
            // 🔵 SLIDE 1 – círculo + seta animada na ponta
            <GridContainer
              rows={1}
              cols={1}
              textMiddle={true}
              coverType="image"
              cover=""
              coverOpacity={1}
            >
              <GridItem
                rowStart={1}
                colStart={1}
                colSpan={1}
                className="flex items-center justify-center"
              >
                <div className="flex items-center justify-center">
                  <div className="relative">
                    <svg
                      viewBox="0 0 100 100"
                      className="h-[clamp(24.688rem,26rem,46.938rem)] w-[clamp(24.688rem,26rem,46.938rem)]"
                    >
                      {/* círculo base cinza */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={radius}
                        fill="none"
                        stroke="#737373"
                        strokeWidth="1"
                      />

                      {/* círculo animado branco */}
                      <motion.circle
                        cx={cx}
                        cy={cy}
                        r={radius}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="1"
                        style={{
                          transformOrigin: "50% 50%",
                          rotate: 155,
                        }}
                        initial={false}
                        animate={{ pathLength }}
                        transition={
                          circlePhase > 0
                            ? {
                                duration: 1.2,
                                ease: easeExpo,
                              }
                            : { duration: 0 }
                        }
                        onUpdate={(latest) => {
                          // Sincronizar pathLengthMotionValue com a animação do círculo
                          if (typeof latest.pathLength === "number") {
                            pathLengthMotionValue.set(latest.pathLength);
                          }
                        }}
                      />

                      {/* 🔹 SETA DENTRO DO SVG - NOVO APPROACH */}
                      <motion.path
                        d={arrowPath}
                        fill="#ffffff"
                        style={{ opacity: arrowOpacity }}
                      />
                    </svg>

                    {/* 📝 TEXTO "CLIENTE" NO CENTRO */}
                    <div className="absolute inset-0 bottom-10 flex items-center justify-center">
                      <motion.p
                        className="text-[#737373] text-[1.852vh] font-normal"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                      >
                        Cliente
                      </motion.p>
                    </div>

                    {/* 📍 1. DIAGNÓSTICO - CIMA */}
                    <AnimatePresence>
                      {circlePhase >= 1 && (
                        <motion.div
                          className="absolute -top-5 left-1/2 transform -translate-x-1/2 -translate-y-full"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                          transition={{ duration: 0.6, ease: easeExpo }}
                        >
                          <p className="text-[#C6C4C4] text-[2.222vh] font-normal whitespace-nowrap">
                            1. Diagnóstico
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* 📍 2. TRANSFORMAÇÃO - DIREITA */}
                    <AnimatePresence>
                      {circlePhase >= 2 && (
                        <motion.div
                          className="absolute right-0 top-3/4 transform translate-x-full -translate-y-1/2 pl-6"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{
                            duration: 0.6,
                            ease: easeExpo,
                            delay: 0.2,
                          }}
                        >
                          <p className="text-[#C6C4C4] text-[2.222vh] font-normal whitespace-nowrap">
                            2. Transformação
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* 📍 3. MENSURAÇÃO - ESQUERDA */}
                    <AnimatePresence>
                      {circlePhase >= 3 && (
                        <motion.div
                          className="absolute left-0 top-3/4 transform -translate-x-full -translate-y-1/2 pr-6"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{
                            duration: 0.6,
                            ease: easeExpo,
                            delay: 0.4,
                          }}
                        >
                          <p className="text-[#C6C4C4] text-[2.222vh] font-normal whitespace-nowrap">
                            3. Mensuração
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </GridItem>
            </GridContainer>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
