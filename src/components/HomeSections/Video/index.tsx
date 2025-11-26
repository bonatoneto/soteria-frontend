"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useVideo } from "@/contexts/VideoContext";
import View from "./View";

export default function VideoSection({ videoPath }: { videoPath: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showRipple, setShowRipple] = useState(false);
  const { setIsPlaying: setGlobalIsPlaying } = useVideo();

  // Sincroniza estado local com contexto global
  useEffect(() => {
    setGlobalIsPlaying(isPlaying);
  }, [isPlaying, setGlobalIsPlaying]);

  // Escuta eventos nativos do vídeo para sincronizar o estado
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
    };
  }, []);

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
      className="w-full h-dvh relative snap"
      data-show-view-cursor="true"
      data-hide-dividers="true"
    >
      <View />
      <div
        className="relative w-full h-full cursor-pointer"
        onClick={handleVideoClick}
      >
        <video
          ref={videoRef}
          src={`${videoPath}#t=0.001`}
          loop
          controls
          preload="auto"
          playsInline
          className="w-full h-full object-contain"
        />
        
        {/* Gradient fade overlays for edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent pointer-events-none" />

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
                      className="absolute inset-0 rounded-full border-4 border-white"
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
