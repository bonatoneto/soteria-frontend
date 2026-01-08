"use client";

import { useFooter } from "@/contexts/FooterContext";
import { useMenu } from "@/contexts/MenuContext";
import { useVideo } from "@/contexts/VideoContext";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function View() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);
  const [isNearMenuButton, setIsNearMenuButton] = useState(false);
  const [isNearBottom, setIsNearBottom] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isOverVideoSection, setIsOverVideoSection] = useState(false);
  const { isMenuOpen } = useMenu();
  const { isPlaying } = useVideo(); // 👈 Pega estado do vídeo

  let isFooterVisible = false;
  try {
    const footerContext = useFooter();
    isFooterVisible = footerContext.isFooterVisible;
  } catch {
    // FooterContext não está disponível
  }

  const requestRef = useRef<number | null>(null);
  const targetPosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    requestAnimationFrame(() => setMounted(true));
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      const isTouchDevice =
        "ontouchstart" in window || navigator.maxTouchPoints > 0;
      const isSmallScreen = window.innerWidth < 768;
      setIsMobile(isTouchDevice || isSmallScreen);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    setVisible(true);
  }, []);

  useEffect(() => {
    setShouldShow(!isMenuOpen && !isFooterVisible);
  }, [isMenuOpen, isFooterVisible]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetPosition.current = { x: e.clientX, y: e.clientY };

      const target = e.target as HTMLElement;
      const videoSection = target.closest('[data-show-video-cursor="true"]');
      setIsOverVideoSection(!!videoSection);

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
      const bottomProximityMargin = 150; // 150px da borda inferior
      const isNearBottomEdge = e.clientY >= window.innerHeight - bottomProximityMargin;
      setIsNearBottom(isNearBottomEdge);
    };

    const animate = () => {
      setPosition((prev) => {
        const dx = targetPosition.current.x - prev.x;
        const dy = targetPosition.current.y - prev.y;
        const delay = 0.15;

        const viewWidth = 160;
        const viewHeight = 80;

        let newX = prev.x + dx * delay;
        let newY = prev.y + dy * delay;

        const maxX = window.innerWidth - viewWidth;
        const maxY = window.innerHeight;

        newX = Math.max(0, Math.min(newX, maxX));
        newY = Math.max(viewHeight, Math.min(newY, maxY));

        return { x: newX, y: newY };
      });

      // Verifica se ainda está sobre a seção de vídeo a cada frame
      if (targetPosition.current.x && targetPosition.current.y) {
        const element = document.elementFromPoint(
          targetPosition.current.x,
          targetPosition.current.y
        );
        if (element) {
          const videoSection = element.closest('[data-show-video-cursor="true"]');
          setIsOverVideoSection(!!videoSection);
        }
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  if (!mounted || !visible || !shouldShow || isMobile)
    return null;

  const showView = shouldShow && !isNearMenuButton && !isNearBottom && isOverVideoSection;

  return createPortal(
    <AnimatePresence>
      {showView && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed pointer-events-none flex items-center justify-center bg-[#C6C4C4]"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            transform: "translate(0, -100%)",
            zIndex: 998,
          }}
        >
          {/* 👇 Muda texto baseado no estado */}
          <div className="px-4 py-4 text-base text-black">
            {isPlaying ? "Pause" : "Play"}
          </div>
          <div className="p-5 bg-black flex items-center justify-center">
            {/* 👇 Muda ícone baseado no estado */}
            {isPlaying ? (
              <Pause className="w-5 h-5" fill="currentColor" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
