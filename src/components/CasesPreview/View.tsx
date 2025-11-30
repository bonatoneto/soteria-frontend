"use client";

import { useFooter } from "@/contexts/FooterContext";
import { useMenu } from "@/contexts/MenuContext";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function View() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);
  const [isNearMenuButton, setIsNearMenuButton] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [hasMovedMouse, setHasMovedMouse] = useState(false);
  const { isMenuOpen } = useMenu();

  let isFooterVisible = false;
  try {
    const footerContext = useFooter();
    isFooterVisible = footerContext.isFooterVisible;
  } catch {
    // FooterContext não está disponível
  }

  const requestRef = useRef<number | null>(null);
  const targetPosition = useRef({
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0,
  });
  const menuCloseTimer = useRef<NodeJS.Timeout | null>(null);
  const [position, setPosition] = useState(() => ({
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0,
  }));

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
    const timer = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMenuOpen || isFooterVisible) {
      if (menuCloseTimer.current) {
        clearTimeout(menuCloseTimer.current);
      }
      setShouldShow(false);
    } else {
      menuCloseTimer.current = setTimeout(() => setShouldShow(true), 300);
    }

    return () => {
      if (menuCloseTimer.current) {
        clearTimeout(menuCloseTimer.current);
      }
    };
  }, [isMenuOpen, isFooterVisible]);

  // Rastreia o mouse e atualiza a posição alvo
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!hasMovedMouse) {
        setHasMovedMouse(true);
      }

      targetPosition.current = { x: e.clientX, y: e.clientY };

      // Verifica proximidade do botão de menu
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
    };

    const animate = () => {
      setPosition((prev) => {
        const dx = targetPosition.current.x - prev.x;
        const dy = targetPosition.current.y - prev.y;
        const delay = 0.15;

        const newX = prev.x + dx * delay;
        const newY = prev.y + dy * delay;

        return { x: newX, y: newY };
      });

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
  }, [hasMovedMouse]);

  const showView = shouldShow && !isNearMenuButton;

  if (!mounted || !visible || !shouldShow || isMobile || !hasMovedMouse)
    return null;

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
            transform: "translate(-50%, -50%)",
            zIndex: 998,
          }}
        >
          <div className="px-4 py-4 text-base text-black">View</div>
          <div className="p-5 bg-black flex items-center justify-center">
            <Image
              src="/assets/icons/double-arrow.svg"
              alt="Double Arrow"
              width={20}
              height={20}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
