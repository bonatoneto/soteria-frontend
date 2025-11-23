"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import View from "./View";

export default function VideoSection({ videoPath }: { videoPath: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showRipple, setShowRipple] = useState(false);

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        // Trigger ripple animation
        setShowRipple(true);
        setTimeout(() => setShowRipple(false), 800);

        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section
      className="w-full h-dvh relative z-999999999 snap"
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
          src={videoPath}
          loop
          className="w-full h-full object-cover"
        />

        {/* Overlay + Botão Play */}
        <AnimatePresence>
          {!isPlaying && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex items-center justify-center bg-black/30"
            >
              {/* Botão Play */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <motion.div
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
                </motion.div>

                {/* Ripple Effect ao clicar */}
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
