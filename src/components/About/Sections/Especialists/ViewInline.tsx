/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useMenu } from "@/contexts/MenuContext";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface ViewInlineProps {
  children: React.ReactNode;
  className?: string;
  label?: string;
}

export default function ViewInline({
  children,
  className = "",
  label = "",
}: ViewInlineProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);
  const [isNearMenuButton, setIsNearMenuButton] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [hasMovedMouse, setHasMovedMouse] = useState(false);
  const { isMenuOpen } = useMenu();

  const requestRef = useRef<number | null>(null);
  const targetPosition = useRef({ x: 0, y: 0 });
  const menuCloseTimer = useRef<NodeJS.Timeout | null>(null);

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
    const timer = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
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
  }, [isMenuOpen]);

  // Reseta hasMovedMouse quando o especialista mudar (children)
  useEffect(() => {
    setHasMovedMouse(false);
  }, [children]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!hasMovedMouse) {
        setHasMovedMouse(true);
      }

      targetPosition.current = { x: e.clientX, y: e.clientY };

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

  const showView =
    mounted &&
    visible &&
    shouldShow &&
    !isNearMenuButton &&
    !isMobile &&
    isHovering &&
    hasMovedMouse;

  const tooltipContent = (
    <AnimatePresence>
      {showView && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="pointer-events-none flex items-center justify-center bg-[#C6C4C4]"
          style={{
            position: "fixed",
            left: `${position.x}px`,
            top: `${position.y}px`,
            transform: "translate(0, -100%)",
            zIndex: 40,
          }}
        >
          <div className="px-4 py-4 text-base text-black">{label}</div>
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
    </AnimatePresence>
  );

  return (
    <>
      <div
        className={`${className} ${isNearMenuButton ? '' : 'cursor-none'}`}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {children}
      </div>
      {mounted && typeof document !== "undefined" && createPortal(tooltipContent, document.body)}
    </>
  );
}
