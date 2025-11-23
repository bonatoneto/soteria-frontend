"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  cubicBezier,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";
import GridContainer, { GridItem } from "@/components/GridContainer";

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

export default function Circle() {
  const progressMotionValue = useMotionValue(0);
  const smoothProgress = useSpring(progressMotionValue, {
    stiffness: 100,
    damping: 30,
    mass: 0.8,
  });

  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollTime = useRef(Date.now());

  const SCROLL_SENSITIVITY = 0.1;
  const SCROLL_COOLDOWN = 50;

  // 🔄 THRESHOLDS para marcadores
  const DIAGNOSTIC_THRESHOLD = 0.316;
  const TRANSFORMATION_THRESHOLD = 0.64;
  const MEASUREMENT_THRESHOLD = 1.0;

  // 🔄 CONTROLE DE VISIBILIDADE DAS MENSAGENS
  const currentProgress = useTransform(smoothProgress, (progress) => progress);
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [showTransformation, setShowTransformation] = useState(false);
  const [showMeasurement, setShowMeasurement] = useState(false);
  const [canLeaveSection, setCanLeaveSection] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [componentKey, setComponentKey] = useState(0);

  // 🔄 RESETA O PROGRESSO quando o componente monta
  useEffect(() => {
    // Força o progresso para 0 IMEDIATAMENTE (sem animação)
    progressMotionValue.jump(0);
    smoothProgress.jump(0);

    setShowDiagnostic(false);
    setShowTransformation(false);
    setShowMeasurement(false);
    setCanLeaveSection(false);

    // Incrementa a key para forçar re-render do AnimatePresence
    setComponentKey((prev) => prev + 1);

    // Marca como montado após o reset
    requestAnimationFrame(() => {
      setIsMounted(true);
    });

    return () => {
      setIsMounted(false);
    };
  }, [progressMotionValue, smoothProgress]);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  // ✅ Controla mensagens E momento em que pode sair da seção
  useEffect(() => {
    const unsubscribe = currentProgress.on("change", (progress) => {
      setShowDiagnostic(progress >= DIAGNOSTIC_THRESHOLD);
      setShowTransformation(progress >= TRANSFORMATION_THRESHOLD);
      setShowMeasurement(progress >= MEASUREMENT_THRESHOLD);

      // ✅ SÓ PERMITE SAIR DEPOIS QUE A ÚLTIMA MENSAGEM APARECEU
      if (progress >= MEASUREMENT_THRESHOLD && !canLeaveSection) {
        setTimeout(() => {
          setCanLeaveSection(true);
        }, 700); // 700ms = 500ms da animação + 200ms de buffer
      }
    });

    return () => unsubscribe();
  }, [currentProgress, canLeaveSection]);

  // 🌐 Fala com o FullpageScroller: bloquear / desbloquear globalmente
  useEffect(() => {
    // enquanto não pode sair, manda bloquear
    window.dispatchEvent(
      new Event(
        canLeaveSection ? "fullpage:unblock-scroll" : "fullpage:block-scroll"
      )
    );
  }, [canLeaveSection]);

  // cleanup: garante que ao sair do slide, o fullpage volta ao normal
  useEffect(() => {
    return () => {
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
    };
  }, []);

  // 🎡 Controle de scroll dentro do Circle
  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      const delta = e.deltaY;

      if (delta === 0) return;

      // ✅ Se já pode sair da seção, NÃO intercepta o scroll:
      // o FullpageScroller assume o controle (pra cima ou pra baixo)
      if (canLeaveSection) {
        return;
      }

      // ❌ Enquanto a animação NÃO terminou, o Circle FICA com o scroll
      const dir = delta > 0 ? 1 : -1;
      const now = Date.now();

      if (now - lastScrollTime.current < SCROLL_COOLDOWN) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      lastScrollTime.current = now;

      // bloqueia propagação pro FullpageScroller
      e.preventDefault();
      e.stopPropagation();

      if (Math.abs(delta) < 20) return;

      const currentProgress = progressMotionValue.get();
      let newProgress = currentProgress;

      if (dir > 0) {
        // avança a animação até 1.0
        newProgress = Math.min(currentProgress + SCROLL_SENSITIVITY, 1.0);
      } else {
        // se quiser, pode permitir "andar pra trás" na animação:
        newProgress = Math.max(currentProgress - SCROLL_SENSITIVITY, 0);
      }

      progressMotionValue.set(newProgress);
      setIsScrolling(true);

      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    },
    [canLeaveSection, progressMotionValue]
  );

  // =========================
  //  CONFIGURAÇÕES DO SVG
  // =========================
  const cx = 50;
  const cy = 50;
  const radius = 49.5;
  const baseAngleDeg = 155;
  const circumference = 2 * Math.PI * radius;

  // 🔄 CALCULA POSIÇÕES DOS MARCADORES
  const getMarkerPosition = (threshold: number) => {
    const sweepDeg = 360 * threshold + 2.3;
    const thetaDeg = baseAngleDeg + sweepDeg;
    const thetaRad = (thetaDeg * Math.PI) / 180;

    return {
      x: cx + radius * Math.cos(thetaRad),
      y: cy + radius * Math.sin(thetaRad),
      angle: thetaRad,
    };
  };

  // 🔄 POSIÇÕES DOS MARCADORES
  const diagnosticPos = getMarkerPosition(DIAGNOSTIC_THRESHOLD);
  const transformationPos = getMarkerPosition(TRANSFORMATION_THRESHOLD);
  const measurementPos = getMarkerPosition(MEASUREMENT_THRESHOLD);

  // 🔄 CRIA STROKEDASHARRAY COM GAPS nos marcadores
  const strokeDashArray = useTransform(smoothProgress, (progress) => {
    const gapSize = 2.1;
    const totalLength = circumference;

    const activeMarkers = [];
    if (progress >= DIAGNOSTIC_THRESHOLD)
      activeMarkers.push(DIAGNOSTIC_THRESHOLD);
    if (progress >= TRANSFORMATION_THRESHOLD)
      activeMarkers.push(TRANSFORMATION_THRESHOLD);
    if (progress >= MEASUREMENT_THRESHOLD)
      activeMarkers.push(MEASUREMENT_THRESHOLD);

    if (activeMarkers.length === 0) {
      const progressLength = progress * totalLength;
      return `${progressLength} ${totalLength - progressLength}`;
    }

    const segments: string[] = [];

    for (let i = 0; i <= activeMarkers.length; i++) {
      const startThreshold = i === 0 ? 0 : activeMarkers[i - 1];
      const endThreshold =
        i === activeMarkers.length ? progress : activeMarkers[i];

      if (endThreshold > startThreshold) {
        const segmentLength = (endThreshold - startThreshold) * totalLength;

        if (i > 0) {
          segments.push(`0 ${gapSize}`);
        }

        if (segmentLength > 0) {
          segments.push(`${segmentLength} 0`);
        }
      }
    }

    const usedLength = progress * totalLength;
    const remainingLength = totalLength - usedLength;
    if (remainingLength > 0) {
      segments.push(`0 ${remainingLength}`);
    }

    return segments.join(" ");
  });

  // 🔄 SETA PRINCIPAL
  const arrowPath = useTransform(smoothProgress, (progress) => {
    if (progress === 0) return "";

    const sweepDeg = 360 * progress + 2;
    const thetaDeg = baseAngleDeg + sweepDeg;
    const thetaRad = (thetaDeg * Math.PI) / 180;

    const tipX = cx + radius * Math.cos(thetaRad);
    const tipY = cy + radius * Math.sin(thetaRad);

    const tangentAngle = thetaRad + Math.PI / 2;
    const arrowSize = 1.8;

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

  // 🔄 SETAS MARCADORAS
  const createMarkerArrow = (position: {
    x: number;
    y: number;
    angle: number;
  }) => {
    const tangentAngle = position.angle + Math.PI / 2;
    const arrowSize = 1.8;

    const tipX = position.x;
    const tipY = position.y;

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
  };

  const arrowOpacity = useTransform(smoothProgress, (progress) => {
    return progress === 0 ? 0 : 1;
  });

  // 🔄 TEXTO DO PROGRESSO
  const progressText = useTransform(
    smoothProgress,
    (progress) => `${Math.round(progress * 100)}%`
  );

  return (
    <div className="h-full w-full overflow-hidden" onWheel={handleWheel}>
      {/* INDICADOR DE PROGRESSO */}
      {/* {isMounted && (
        <AnimatePresence key={`progress-${componentKey}`}>
          <motion.div
            className="absolute top-4 right-4 z-50"
            style={{ opacity: isScrolling ? 1 : 0.5 }}
            transition={{ duration: 0.6, ease: easeExpo }}
          >
            <div className="bg-black/70 backdrop-blur-md px-3 py-2 rounded-lg">
              <motion.p className="text-white text-sm">{progressText}</motion.p>
            </div>
          </motion.div>
        </AnimatePresence>
      )} */}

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
          {isMounted && (
            <AnimatePresence key={`circle-${componentKey}`}>
              <motion.div className="flex items-center justify-center">
                <div className="relative">
                  <svg
                    viewBox="0 0 100 100"
                    className="h-[18rem] w-[18rem] 
           sm:h-[24rem] sm:w-[24rem] 
           md:h-[35rem] md:w-[25rem]
           lg:h-[27rem] lg:w-[27rem]
           xl:h-[30rem] xl:w-[30rem]"
                  >
                    {/* CÍRCULO BASE CINZA */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill="none"
                      stroke="#737373"
                      strokeWidth="0.25"
                    />

                    {/* 🔄 CÍRCULO ANIMADO COM GAPS nos marcadores */}
                    <motion.circle
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="0.25"
                      style={{
                        transformOrigin: "50% 50%",
                        rotate: 155,
                        strokeDasharray: strokeDashArray,
                      }}
                    />

                    {/* 🔹 SETA PRINCIPAL */}
                    <motion.path
                      d={arrowPath}
                      fill="#ffffff"
                      style={{ opacity: arrowOpacity }}
                    />

                    {/* 🔹 SETAS MARCADORAS */}
                    <AnimatePresence>
                      {showDiagnostic && (
                        <motion.path
                          d={createMarkerArrow(diagnosticPos)}
                          fill="#fff"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: easeExpo }}
                        />
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                      {showTransformation && (
                        <motion.path
                          d={createMarkerArrow(transformationPos)}
                          fill="#fff"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: easeExpo,
                            delay: 0.1,
                          }}
                        />
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                      {showMeasurement && (
                        <motion.path
                          d={createMarkerArrow(measurementPos)}
                          fill="#fff"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: easeExpo,
                            delay: 0.2,
                          }}
                        />
                      )}
                    </AnimatePresence>
                  </svg>

                  {/* TEXTO "CLIENTE" NO CENTRO */}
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

                  {/* MENSAGENS */}
                  <AnimatePresence>
                    {showDiagnostic && (
                      <motion.div
                        className="absolute -top-5 left-1/2 transform -translate-x-1/2 -translate-y-full"
                        initial={{ opacity: 0, y: 20, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.5, ease: easeExpo }}
                        exit={{
                          opacity: 0,
                          scale: 2,
                          y: -40,
                          transition: {
                            duration: 0.8,
                            delay: 0,
                            ease: easeExpo,
                          },
                        }}
                      >
                        <p className="text-[#C6C4C4] text-[2.222vh] font-normal whitespace-nowrap">
                          1. Diagnóstico
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Transformação - mais próximo e menor no mobile */}
                  <AnimatePresence>
                    {showTransformation && (
                      <motion.div
                        className="absolute right-0 top-3/4 transform translate-x-full -translate-y-1/2 
                 pl-2 lg:pl-6" // 👈 padding menor no mobile
                        initial={{ opacity: 0, x: -20, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{
                          duration: 0.5,
                          ease: easeExpo,
                          delay: 0.1,
                        }}
                        exit={{
                          opacity: 0,
                          scale: 2,
                          x: 40,
                          transition: {
                            duration: 0.8,
                            delay: 0.1,
                            ease: easeExpo,
                          },
                        }}
                      >
                        <p
                          className="text-[#C6C4C4] text-right font-normal whitespace-nowrap
                    text-[clamp(0.775rem,2vh,2.222vh)]"
                        >
                          {" "}
                          {/* 👈 menor no mobile */}
                          2. Transformação
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Mensuração - mais próximo e menor no mobile */}
                  <AnimatePresence>
                    {showMeasurement && (
                      <motion.div
                        className="absolute left-0 top-3/4 transform -translate-x-full -translate-y-1/2 
                 pr-2 lg:pr-6" // 👈 padding menor no mobile
                        initial={{ opacity: 0, x: 20, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{
                          duration: 0.5,
                          ease: easeExpo,
                          delay: 0.2,
                        }}
                        exit={{
                          opacity: 0,
                          scale: 2,
                          x: -40,
                          transition: {
                            duration: 0.8,
                            delay: 0.2,
                            ease: easeExpo,
                          },
                        }}
                      >
                        <p
                          className="text-[#C6C4C4] font-normal whitespace-nowrap
                    text-[clamp(0.775rem,2vh,2.222vh)]"
                        >
                          {" "}
                          {/* 👈 menor no mobile */}
                          3. Mensuração
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </GridItem>
      </GridContainer>
    </div>
  );
}
