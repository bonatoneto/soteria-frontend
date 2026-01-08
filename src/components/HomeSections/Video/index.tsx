"use client";

import { useVideo } from "@/contexts/VideoContext";
import { useHLSVideo } from "@/hooks/useHLSVideo";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import View from "./View";

export default function VideoSection({ videoPath }: { videoPath: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showRipple, setShowRipple] = useState(false);
  const [isNearMenuButton, setIsNearMenuButton] = useState(false);
  const [isNearBottom, setIsNearBottom] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { setIsPlaying: setGlobalIsPlaying } = useVideo();

  // Hook HLS para streaming adaptativo
  const { error } = useHLSVideo({
    videoRef,
    src: videoPath,
    isInView,
  });

  // Sincroniza estado local com contexto global
  useEffect(() => {
    setGlobalIsPlaying(isPlaying);
  }, [isPlaying, setGlobalIsPlaying]);

  // Escuta eventos nativos do vídeo para sincronizar o estado
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isInView) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePlaying = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener("play", handlePlay);
    video.addEventListener("playing", handlePlaying);
    video.addEventListener("pause", handlePause);

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("pause", handlePause);
    };
  }, [isInView]);

  // Bloqueia/desbloqueia o FullpageScroller baseado no estado do vídeo
  useEffect(() => {
    if (isPlaying) {
      window.dispatchEvent(new Event("fullpage:block-scroll"));
    } else {
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
    }

    return () => {
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
    };
  }, [isPlaying]);

  // Intersection Observer para lazy loading do vídeo
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Detecta proximidade do botão de menu e borda inferior (otimizado com throttle)
  useEffect(() => {
    let throttleTimeout: NodeJS.Timeout | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      if (throttleTimeout) return;

      throttleTimeout = setTimeout(() => {
        throttleTimeout = null;
      }, 100); // Throttle de 100ms

      const menuButtonX = window.innerWidth - 48 - 48;
      const menuButtonY = 56;
      const menuButtonWidth = 48;
      const menuButtonHeight = 48;
      const proximityMargin = 48;

      const isNear =
        e.clientX >= menuButtonX - proximityMargin &&
        e.clientX <= menuButtonX + menuButtonWidth + proximityMargin &&
        e.clientY >= menuButtonY - proximityMargin &&
        e.clientY <= menuButtonY + menuButtonHeight + proximityMargin;

      setIsNearMenuButton(isNear);

      // Detecta proximidade da borda inferior da tela
      const bottomProximityMargin = 150;
      const isNearBottomEdge = e.clientY >= window.innerHeight - bottomProximityMargin;
      setIsNearBottom(isNearBottomEdge);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (throttleTimeout) clearTimeout(throttleTimeout);
    };
  }, []);

  const handleVideoClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // 👇 Ignora cliques no próprio elemento <video> (controles nativos)
    if (e.target === videoRef.current) {
      return;
    }

    // Só permite cliques na overlay ou no botão customizado
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        setShowRipple(true);
        setTimeout(() => setShowRipple(false), 800);
        videoRef.current.play();
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`w-full h-dvh relative snap ${
        isNearMenuButton || isNearBottom ? "" : "cursor-none"
      }`}
      data-show-video-cursor="true"
      data-hide-dividers="true"
    >
      <View />
      <div
        className={`relative w-full h-full ${
          isNearMenuButton || isNearBottom ? "" : "cursor-none"
        }`}
        onClick={handleVideoClick}
      >
        {isInView ? (
          <>
            <video
              ref={videoRef}
              loop
              controls
              preload="metadata"
              playsInline
              className="w-full h-full object-contain will-change-auto"
            />

            {/* Indicador de erro */}
            {error && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                <div className="bg-red-500/20 backdrop-blur-sm px-6 py-4 rounded-lg border border-red-500/50">
                  <p className="text-red-200 text-sm">{error}</p>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <div className="animate-pulse text-white/50">
              Carregando vídeo...
            </div>
          </div>
        )}

        {/* Gradient fade overlays for edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-black to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-black to-transparent pointer-events-none" />

        {/* Overlay + Botão Play */}
        <AnimatePresence>
          {!isPlaying && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative pointer-events-auto"
              >
                {/* <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                  }}
                  className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                >
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="ml-1"
                  >
                    <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
                  </svg>
                </motion.div> */}

                <AnimatePresence>
                  {showRipple && (
                    <motion.div
                      initial={{ scale: 1, opacity: 0.6 }}
                      animate={{ scale: 2.5, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="absolute inset-0 rounded-full border-4"
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
