/* eslint-disable react-hooks/purity */
"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
import {
  AnimatePresence,
  cubicBezier,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

export default function Circle({ isActive = false }: { isActive?: boolean }) {
  const progressMotionValue = useMotionValue(0);
  const smoothProgress = useSpring(progressMotionValue, {
    stiffness: 100,
    damping: 30,
    mass: 0.8,
  });

  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollTime = useRef(Date.now());

  // 🔥 NOVO: Estado para touch
  const touchStartY = useRef<number | null>(null);
  const lastTouchY = useRef<number | null>(null);
  const isTouchingRef = useRef(false);
  const requireReleaseToLeaveRef = useRef(false);

  const SCROLL_SENSITIVITY = 0.1;
  const SCROLL_COOLDOWN = 50;
  const TOUCH_SENSITIVITY = 0.002; // 👈 Sensibilidade para touch
  const PROGRESS_EPSILON = 0.02;

  // 🔄 THRESHOLDS para marcadores
  const DIAGNOSTIC_THRESHOLD = 0.0; // Aparece logo no início (topo)
  const TRANSFORMATION_THRESHOLD = 0.31; // Aparece no lado direito
  const MEASUREMENT_THRESHOLD = 0.69; // Aparece quando completa o círculo
  const CIRCLE_VIRTUOUS = 0.98;

  // 🔄 CONTROLE DE VISIBILIDADE DAS MENSAGENS
  const currentProgress = useTransform(smoothProgress, (progress) => progress);
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [showTransformation, setShowTransformation] = useState(false);
  const [showMeasurement, setShowMeasurement] = useState(false);
  const [showCircleVirtuous, setShowCircleVirtuous] = useState(false);
  const [canLeaveSection, setCanLeaveSection] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [componentKey, setComponentKey] = useState(0);

  // 🔄 ESTADO DE ZOOM (12% instantâneo)
  const [isZoomed, setIsZoomed] = useState(false);
  const [isZoomAnimating, setIsZoomAnimating] = useState(false);
  const [isCircleAnimationComplete, setIsCircleAnimationComplete] = useState(false);
  const zoomTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // 🔄 RESETA O PROGRESSO quando o componente monta
  useEffect(() => {
    progressMotionValue.jump(0);
    smoothProgress.jump(0);

    setShowDiagnostic(false);
    setShowTransformation(false);
    setShowMeasurement(false);
    setShowCircleVirtuous(false);
    setCanLeaveSection(false);
    setIsZoomed(false); // Reset zoom
    setIsZoomAnimating(false);
    setIsCircleAnimationComplete(false);

    setComponentKey((prev) => prev + 1);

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
      if (zoomTimeoutRef.current) {
        clearTimeout(zoomTimeoutRef.current);
      }
    };
  }, []);

  // ✅ Controla mensagens (REMOVIDO AUTO-EXIT)
  useEffect(() => {
    const unsubscribe = currentProgress.on("change", (progress) => {
      setShowDiagnostic(progress >= DIAGNOSTIC_THRESHOLD);
      setShowTransformation(progress >= TRANSFORMATION_THRESHOLD);
      setShowMeasurement(progress >= MEASUREMENT_THRESHOLD);
      setShowCircleVirtuous(progress >= CIRCLE_VIRTUOUS);

      // Detecta quando a animação smooth completa em 100%
      if (progress >= 0.999) {
        setIsCircleAnimationComplete(true);
      } else {
        setIsCircleAnimationComplete(false);
      }
    });

    return () => unsubscribe();
  }, [
    currentProgress,
    DIAGNOSTIC_THRESHOLD,
    TRANSFORMATION_THRESHOLD,
    MEASUREMENT_THRESHOLD,
    CIRCLE_VIRTUOUS,
  ]);

  // 🌐 Fala com o FullpageScroller: bloquear / desbloquear globalmente
  useEffect(() => {
    if (!isActive) return;

    window.dispatchEvent(
      new Event(
        canLeaveSection ? "fullpage:unblock-scroll" : "fullpage:block-scroll"
      )
    );
  }, [canLeaveSection, isActive]);

  // Se atingir o final enquanto ainda está tocando, exige soltar o dedo antes de liberar o fullpage
  useEffect(() => {
    if (canLeaveSection && isTouchingRef.current) {
      requireReleaseToLeaveRef.current = true;
    }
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

      const currentProgress = progressMotionValue.get();

      // Se já pode sair, deixa o evento propagar (não chama preventDefault)
      if (canLeaveSection) {
        // Se estiver voltando (scroll pra cima), bloqueia a saída e volta pro zoom
        if (delta < 0) {
          e.preventDefault();
          e.stopPropagation();
          setCanLeaveSection(false);
          setIsZoomed(true);
          window.dispatchEvent(new Event("fullpage:block-scroll"));
          return;
        }
        window.dispatchEvent(new Event("fullpage:unblock-scroll"));
        return;
      }

      const dir = delta > 0 ? 1 : -1;
      const now = Date.now();

      if (now - lastScrollTime.current < SCROLL_COOLDOWN) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      lastScrollTime.current = now;

      if (Math.abs(delta) < 20) return;

      // Se está no topo e tenta subir, libera o scroll
      if (dir < 0 && currentProgress <= PROGRESS_EPSILON) {
        window.dispatchEvent(new Event("fullpage:unblock-scroll"));
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      // LÓGICA DE ZOOM E SAÍDA
      if (currentProgress >= 1.0) {
        if (dir > 0) {
          // Scroll pra baixo
          // Só permite zoom se a animação smooth do círculo já completou
          if (!isZoomed && !isZoomAnimating && isCircleAnimationComplete) {
            // Inicia o zoom
            setIsZoomed(true);
            setIsZoomAnimating(true);

            // Limpa timeout anterior se existir
            if (zoomTimeoutRef.current) {
              clearTimeout(zoomTimeoutRef.current);
            }

            // Aguarda 300ms (animação)
            zoomTimeoutRef.current = setTimeout(() => {
              setIsZoomAnimating(false);
            }, 300);
          } else if (isZoomed && !isZoomAnimating) {
            // Só permite sair se o zoom já completou E o hold de 1s passou
            setCanLeaveSection(true);
            window.dispatchEvent(new Event("fullpage:unblock-scroll"));
          }
          // Se isZoomAnimating === true OU isCircleAnimationComplete === false, ignora o scroll (bloqueia)
        } else {
          // Scroll pra cima
          if (isZoomed) {
            setIsZoomed(false);
            setIsZoomAnimating(false);
            // Limpa timeout se estiver rodando
            if (zoomTimeoutRef.current) {
              clearTimeout(zoomTimeoutRef.current);
            }
          } else {
            // Volta a reduzir o progresso
            const newProgress = Math.max(currentProgress - SCROLL_SENSITIVITY, 0);
            progressMotionValue.set(newProgress);
          }
        }
        return;
      }

      // Scroll normal (progresso < 1.0)
      let newProgress = currentProgress;

      if (dir > 0) {
        newProgress = Math.min(currentProgress + SCROLL_SENSITIVITY, 1.0);
      } else {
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
    [canLeaveSection, progressMotionValue, isZoomed, isZoomAnimating, isCircleAnimationComplete]
  );

  // 🔥 NOVO: Handlers para touch (mobile)
  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      touchStartY.current = e.touches[0].clientY;
      lastTouchY.current = e.touches[0].clientY;
      isTouchingRef.current = true;
    },
    []
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (touchStartY.current === null || lastTouchY.current === null) return;

      const currentY = e.touches[0].clientY;
      const deltaY = lastTouchY.current - currentY; // Invertido para ficar natural
      lastTouchY.current = currentY;

      // Se já pode sair, deixa o evento propagar (não chama preventDefault)
      if (canLeaveSection && !requireReleaseToLeaveRef.current) {
        // Se estiver voltando (scroll pra cima), bloqueia a saída e volta pro zoom
        if (deltaY < 0) {
           // Bloqueia propagação pro FullpageScroller
          e.preventDefault();
          e.stopPropagation();
          setCanLeaveSection(false);
          setIsZoomed(true);
          window.dispatchEvent(new Event("fullpage:block-scroll"));
          return;
        }
        window.dispatchEvent(new Event("fullpage:unblock-scroll"));
        return;
      }

      const currentProgress = progressMotionValue.get();
      const movingBackwards = deltaY < 0;
      const atStart = currentProgress <= PROGRESS_EPSILON;

      if (!canLeaveSection && atStart && movingBackwards) {
        window.dispatchEvent(new Event("fullpage:unblock-scroll"));
        return;
      }

      // Garante que o fullpage fique bloqueado enquanto animamos
      window.dispatchEvent(new Event("fullpage:block-scroll"));

      // Bloqueia propagação pro FullpageScroller
      e.preventDefault();
      e.stopPropagation();

      // LÓGICA DE ZOOM E SAÍDA (TOUCH)
      if (currentProgress >= 1.0) {
        if (deltaY > 0) {
          // Scroll pra baixo
          // Só permite zoom se a animação smooth do círculo já completou
          if (!isZoomed && !isZoomAnimating && isCircleAnimationComplete) {
            // Inicia o zoom
            setIsZoomed(true);
            setIsZoomAnimating(true);

            // Limpa timeout anterior se existir
            if (zoomTimeoutRef.current) {
              clearTimeout(zoomTimeoutRef.current);
            }

            // Aguarda 300ms (animação)
            zoomTimeoutRef.current = setTimeout(() => {
              setIsZoomAnimating(false);
            }, 300);
          } else if (isZoomed && !isZoomAnimating) {
            // Só permite sair se o zoom já completou E o hold de 1s passou
            setCanLeaveSection(true);
            window.dispatchEvent(new Event("fullpage:unblock-scroll"));
          }
          // Se isZoomAnimating === true OU isCircleAnimationComplete === false, ignora o scroll (bloqueia)
        } else {
          // Scroll pra cima
          if (isZoomed) {
            setIsZoomed(false);
            setIsZoomAnimating(false);
            // Limpa timeout se estiver rodando
            if (zoomTimeoutRef.current) {
              clearTimeout(zoomTimeoutRef.current);
            }
          } else {
            // Volta a reduzir o progresso
            const progressDelta = deltaY * TOUCH_SENSITIVITY;
            const newProgress = Math.max(
              0,
              Math.min(currentProgress + progressDelta, 1.0)
            );
            progressMotionValue.set(newProgress);
          }
        }
        return;
      }

      const progressDelta = deltaY * TOUCH_SENSITIVITY;

      const newProgress = Math.max(
        0,
        Math.min(currentProgress + progressDelta, 1.0)
      );

      progressMotionValue.set(newProgress);
      setIsScrolling(true);

      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    },
    [canLeaveSection, progressMotionValue, isZoomed, isZoomAnimating, isCircleAnimationComplete]
  );

  const handleTouchEnd = useCallback(() => {
    touchStartY.current = null;
    lastTouchY.current = null;
    isTouchingRef.current = false;
    requireReleaseToLeaveRef.current = false;
    if (canLeaveSection) {
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
    }
  }, [canLeaveSection]);

  // =========================
  //  CONFIGURAÇÕES DO SVG
  // =========================
  const cx = 50;
  const cy = 50;
  const radius = 49.5;
  const baseAngleDeg = -90; // Começa no topo do círculo (12h)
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
  const circleVirtuousPos = getMarkerPosition(CIRCLE_VIRTUOUS);

  // 🔄 CRIA STROKEDASHARRAY COM GAPS nos marcadores
  const strokeDashArray = useTransform(smoothProgress, (progress) => {
    const gapSize = 0.3;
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

  // 🔄 CONTROLE DE TAMANHO RESPONSIVO
  const [baseSize, setBaseSize] = useState(18); // Default mobile size in rem
  const [windowWidth, setWindowWidth] = useState(1920); // Default width for SSR

  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;
      setWindowWidth(width);

      if (width < 640) {
        setBaseSize(13);
      } else if (width < 768) {
        setBaseSize(18);
      } else if (width < 1024) {
        setBaseSize(20);
      } else if (width < 1280) {
        setBaseSize(22);
      } else if (width < 1536) {
        setBaseSize(24);
      } else {
        // 2xl and above
        setBaseSize(30);
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const circleSize = useTransform(smoothProgress, (p) => {
    // Base growth factor
    const baseGrowthFactor = windowWidth >= 1536 ? 1.1 : 1.05;

    // Calculate size with continuous growth
    // Instead of multiplying by p at the end, we apply growth throughout
    const baseSize_at_p = baseSize + baseSize * (baseGrowthFactor - 1) * p;

    // Add extra accelerated growth in the final 10%
    if (p >= 0.9) {
      const finalProgress = (p - 0.9) / 0.1; // 0 to 1 in the final 10%
      const extraGrowth = baseSize * 0.02 * finalProgress; // Extra 2% of base size
      return `${baseSize_at_p + extraGrowth}rem`;
    }

    return `${baseSize_at_p}rem`;
  });

  // 🔄 CALCULA TAMANHO DA FONTE SVG PARA MATCH COM REM
  const getSvgFontSize = () => {
    let targetRem = 0.7; // Default (< 768px)
    if (windowWidth >= 1280) targetRem = 1.0; // xl
    else if (windowWidth >= 1024) targetRem = 0.9; // lg
    else if (windowWidth >= 768) targetRem = 0.8; // md

    // 1 unidade SVG = baseSize / 100 (em rem)
    const safeBaseSize = baseSize || 18;
    const svgUnitRem = safeBaseSize / 100;

    return targetRem / svgUnitRem;
  };

  const svgFontSize = getSvgFontSize();

  return (
    <div
      className="h-full w-full overflow-hidden"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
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
          <motion.div
            className="flex items-center justify-center w-full h-full"
            style={{
              transform: isZoomed ? "scale(1.12)" : "scale(1)", // 12% de zoom instantâneo
              transition: "transform 0.3s ease-out",
            }}
          >
            {isMounted && (
              <AnimatePresence key={`circle-${componentKey}`}>
                <motion.div className="flex items-center justify-center">
                  <div className="relative">
                    <motion.svg
                      viewBox="0 0 100 100"
                      style={{ width: circleSize, height: circleSize }}
                      className="transition-all duration-75 ease-linear"
                    >
                      {/* CÍRCULO BASE CINZA */}
                      {/* <circle
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill="none"
                      stroke="#737373"
                      strokeWidth="0.25"
                    /> */}

                      {/* 🔄 CÍRCULO ANIMADO COM GAPS nos marcadores */}
                      <motion.circle
                        cx={cx}
                        cy={cy}
                        r={radius}
                        fill="none"
                        stroke="#c6c4c4"
                        strokeWidth="0.25"
                        style={{
                          transformOrigin: "50% 50%",
                          rotate: -90, // Alinhado com baseAngleDeg
                          strokeDasharray: strokeDashArray,
                        }}
                      />

                      {/* 🔹 SETA PRINCIPAL */}
                      <motion.path
                        d={arrowPath}
                        fill="#737373"
                        style={{ opacity: arrowOpacity }}
                      />

                      {/* 🔹 SETAS MARCADORAS */}

                      <AnimatePresence>
                        {showTransformation && (
                          <motion.path
                            d={createMarkerArrow(transformationPos)}
                            fill="#737373"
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
                            fill="#737373"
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

                      {/* 🔹 TEXTO CURVADO "CÍRCULO VIRTUOSO" */}
                      <defs>
                        <path
                          id="circlePath"
                          d="M 2,26 A 38,42 0 0,1 31,2"
                          fill="none"
                        />
                      </defs>

                      <AnimatePresence>
                        {showCircleVirtuous && (
                          <motion.text
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{
                              duration: 0.5,
                              ease: easeExpo,
                              delay: 0.3,
                            }}
                            fill="#737373"
                            style={{ fontSize: svgFontSize }}
                            className="font-normal whitespace-nowrap text-[0.7rem] md:text-[0.8rem] lg:text-[0.9rem] xl:text-[1rem]"
                          >
                            <textPath href="#circlePath" startOffset="0%">
                              ciclo virtuoso
                            </textPath>
                          </motion.text>
                        )}
                      </AnimatePresence>
                    </motion.svg>

                    {/* TEXTO "CLIENTE" NO CENTRO */}
                    <div className="absolute inset-0 bottom-10 flex items-center justify-center">
                      <AnimatePresence>
                        {showDiagnostic && (
                          <motion.p
                            className="text-[#737373] text-[0.7rem] md:text-[0.8rem] lg:text-[0.9rem] xl:text-[1rem] font-normal"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.5, ease: easeExpo }}
                          >
                            Cliente
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* MENSAGENS */}
                    <AnimatePresence>
                      {showDiagnostic && (
                        <motion.div
                          className="absolute -top-2 md:-top-5 left-1/2 transform -translate-x-1/2 -translate-y-full"
                          initial={{ opacity: 0, y: 20, scale: 0.8 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.5, ease: easeExpo }}
                          exit={
                            isCircleAnimationComplete
                              ? undefined
                              : {
                                  opacity: 0,
                                  scale: 2,
                                  y: -40,
                                  transition: {
                                    duration: 0.8,
                                    delay: 0,
                                    ease: easeExpo,
                                  },
                                }
                          }
                        >
                          <p className="text-[#737373] text-[0.7rem] md:text-[0.8rem] lg:text-[0.9rem] xl:text-[1rem] font-normal whitespace-nowrap">
                            1. Diagnóstico
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                      {showTransformation && (
                        <motion.div
                          className="absolute -right-[30%] md:right-0 top-[85%] md:top-[71%] transform translate-x-0 md:translate-x-full -translate-y-1/2 pl-0 md:pl-2"
                          initial={{ opacity: 0, x: -20, scale: 0.8 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          transition={{
                            duration: 0.5,
                            ease: easeExpo,
                            delay: 0.1,
                          }}
                          exit={
                            isCircleAnimationComplete
                              ? undefined
                              : {
                                  opacity: 0,
                                  scale: 2,
                                  x: 40,
                                  transition: {
                                    duration: 0.8,
                                    delay: 0.1,
                                    ease: easeExpo,
                                  },
                                }
                          }
                        >
                          <p
                            className="text-[#737373] text-right font-normal whitespace-nowrap
                    text-[0.7rem] md:text-[0.8rem] lg:text-[0.9rem] xl:text-[1rem]"
                          >
                            2. Transformação
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                      {showMeasurement && (
                        <motion.div
                          className="absolute -left-[28%] md:left-0 top-[85%] md:top-[71%] transform translate-x-0 md:-translate-x-full -translate-y-1/2 pr-0 md:pr-2"
                          initial={{ opacity: 0, x: 20, scale: 0.8 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          transition={{
                            duration: 0.5,
                            ease: easeExpo,
                            delay: 0.2,
                          }}
                          exit={
                            isCircleAnimationComplete
                              ? undefined
                              : {
                                  opacity: 0,
                                  scale: 2,
                                  x: -40,
                                  transition: {
                                    duration: 0.8,
                                    delay: 0.2,
                                    ease: easeExpo,
                                  },
                                }
                          }
                        >
                          <p
                            className="text-[#737373] font-normal whitespace-nowrap
                    text-[0.7rem] md:text-[0.8rem] lg:text-[0.9rem] xl:text-[1rem]"
                          >
                            3. Mensuração
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </motion.div>
        </GridItem>
      </GridContainer>
    </div>
  );
}
