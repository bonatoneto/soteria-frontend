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

      // borda → deixa o FullpageScroller agir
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
        if (circlePhase === 0) {
          e.preventDefault();
          e.stopPropagation();
          setCirclePhase(1);
          return;
        }

        if (circlePhase === 1) {
          e.preventDefault();
          e.stopPropagation();
          setCirclePhase(2);
          return;
        }

        if (circlePhase === 2) {
          e.preventDefault();
          e.stopPropagation();
          setCirclePhase(3);
          return;
        }

        // fase 3 → já completou a volta, agora deixa o evento subir
        return;
      }
    }
  };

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
  //  SETA NA PONTA DO ARCO (ANIMADA) - USANDO ÍCONE
  // =========================
  const cx = 50;
  const cy = 50;
  const radius = 49.5;
  const baseAngleDeg = 155; // mesmo rotate do arco

  // Transform para posição X da seta (em porcentagem)
  const arrowX = useTransform(pathLengthMotionValue, (latest) => {
    if (latest === 0) return "50%"; // centro quando não tem linha

    // Offset para a seta ficar ligeiramente à frente da linha
    const arrowOffset = -0.0;
    const arrowPathLength = Math.min(latest + arrowOffset, 1.0);

    const sweepDeg = 360 * arrowPathLength;
    const thetaDeg = baseAngleDeg + sweepDeg;
    const thetaRad = (thetaDeg * Math.PI) / 180;

    // Converter de coordenadas SVG (0-100) para porcentagem
    const x = cx + radius * Math.cos(thetaRad);
    return `${x}%`;
  });

  // Transform para posição Y da seta (em porcentagem)
  const arrowY = useTransform(pathLengthMotionValue, (latest) => {
    if (latest === 0) return "50%"; // centro quando não tem linha

    // Offset para a seta ficar ligeiramente à frente da linha
    const arrowOffset = 0.0;
    const arrowPathLength = Math.min(latest + arrowOffset, 1.0);

    const sweepDeg = 360 * arrowPathLength;
    const thetaDeg = baseAngleDeg + sweepDeg;
    const thetaRad = (thetaDeg * Math.PI) / 180;

    // Converter de coordenadas SVG (0-100) para porcentagem
    const y = cy + radius * Math.sin(thetaRad);
    return `${y}%`;
  });

  // Transform para rotação da seta (direção tangente)
  const arrowRotation = useTransform(pathLengthMotionValue, (latest) => {
    if (latest === 0) return 0;

    const arrowOffset = 0.04;
    const arrowPathLength = Math.min(latest + arrowOffset, 1.0);

    const sweepDeg = 360 * arrowPathLength;
    const thetaDeg = baseAngleDeg + sweepDeg;

    // A seta deve apontar na direção tangente (90° à frente da direção radial)
    return thetaDeg + 90;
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
                <h3 className="text-[14.815vh] leading-[14.815vh]">Serviços</h3>
              </GridItem>
              <GridItem
                rowStart={2}
                colSpan={3}
                colEnd={10}
                colStart={9}
                className="h-full flex items-center mb-6"
              >
                <p className="text-lg">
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
                      className="h-[69.723vh] w-[69.538vh]"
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

                    {/* 🔹 ÍCONE SETA ANIMADA NA PONTA DA LINHA */}
                    <motion.div
                      style={{
                        position: "absolute",
                        left: arrowX,
                        top: arrowY,
                        x: "-50%", // centraliza no ponto
                        y: "-50%", // centraliza no ponto
                        rotate: arrowRotation,
                        opacity: arrowOpacity,
                      }}
                      className="w-4 h-4 text-white"
                    >
                      <svg
                        fill="#fff"
                        height="18px"
                        width="18px"
                        version="1.1"
                        id="Capa_1"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 492.432 492.432"
                      >
                        <g id="XMLID_134_">
                          <path
                            id="XMLID_135_"
                            d="M142.238,492.432c-9.79,0-19.588-3.736-27.05-11.209c-14.945-14.934-14.945-39.162,0-54.098l180.9-180.909
		l-180.9-180.91c-14.945-14.935-14.945-39.163,0-54.098c14.926-14.944,39.172-14.944,54.098,0l207.96,207.958
		c14.943,14.935,14.943,39.164,0,54.1l-207.96,207.957C161.824,488.697,152.026,492.432,142.238,492.432z"
                          />
                        </g>
                      </svg>
                    </motion.div>

                    {/* 📍 1. DIAGNÓSTICO - CIMA */}
                    <AnimatePresence>
                      {circlePhase >= 1 && (
                        <motion.div
                          className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full pb-4"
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
