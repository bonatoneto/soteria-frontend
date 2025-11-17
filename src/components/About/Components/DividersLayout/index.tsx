"use client";
import { useDividers } from "@/contexts/DividersContext";
import React, { useEffect, useState } from "react";
import "./styles.css";

interface DividersLayoutProps {
  children: React.ReactNode;
  topLabel?: React.ReactNode;
  middleLabel?: React.ReactNode;
  bottomLabel?: React.ReactNode;
}

const variantStyles = {
  primary: {
    dividerColor: "#C6C4C4",
    labelColor: "#C6C4C4",
  },
  secondary: {
    dividerColor: "#737373",
    labelColor: "#737373",
  },
};

const DividersLayout: React.FC<DividersLayoutProps> = ({ children }) => {
  const [mounted, setMounted] = useState(false);
  const { variant, topLabel, middleLabel, bottomLabel } = useDividers();
  const { dividerColor, labelColor } = variantStyles[variant];
  const [currentDividerColor, setCurrentDividerColor] = useState(dividerColor);
  const [currentLabelColor, setCurrentLabelColor] = useState(labelColor);

  useEffect(() => {
    // Trigger animation on mount with requestAnimationFrame
    const timer = requestAnimationFrame(() => {
      setMounted(true);
    });

    return () => {
      cancelAnimationFrame(timer);
    };
  }, []);

  useEffect(() => {
    // Observer para detectar mudanças nas seções visíveis
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const section = entry.target as HTMLElement;
            const newDividerColor = section.getAttribute("data-divider-color");
            const newLabelColor = section.getAttribute("data-label-color");

            if (newDividerColor) {
              setCurrentDividerColor(newDividerColor);
            } else {
              setCurrentDividerColor(dividerColor);
            }

            if (newLabelColor) {
              setCurrentLabelColor(newLabelColor);
            } else {
              setCurrentLabelColor(labelColor);
            }
          }
        });
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
        rootMargin: "-20% 0px -20% 0px",
      }
    );

    // Observa todas as seções
    const sections = document.querySelectorAll("section");
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, [dividerColor, labelColor]);

  // Responsivo: 16px para mobile, 48px para tablets/desktops
  const [sidePadding, setSidePadding] = useState(48);
  useEffect(() => {
    function handleResize() {
      setSidePadding(window.innerWidth < 768 ? 16 : 48);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Dividers fixos com animação de fade e transição de cor */}
      <div
        className={`divider-line ${mounted ? "divider-visible" : ""}`}
        style={{
          backgroundColor: currentDividerColor,
          top: "48px",
          left: `${sidePadding}px`,
          right: `${sidePadding}px`,
          transitionDelay: "0.5s",
          transition:
            "opacity 0.5s ease-in-out, background-color 0.5s ease-in-out",
        }}
      />
      <div
        className={`divider-line ${mounted ? "divider-visible" : ""}`}
        style={{
          backgroundColor: currentDividerColor,
          top: "50%",
          left: `${sidePadding}px`,
          right: `${sidePadding}px`,
          transform: "translateY(-50%)",
          transitionDelay: "2.5s",
          transition:
            "opacity 2.5s ease-in-out, background-color 2.5s ease-in-out",
        }}
      />
      <div
        className={`divider-line ${mounted ? "divider-visible" : ""}`}
        style={{
          backgroundColor: currentDividerColor,
          bottom: "48px",
          left: `${sidePadding}px`,
          right: `${sidePadding}px`,
          transitionDelay: "5s",
          transition: "opacity 5s ease-in-out, background-color 5s ease-in-out",
        }}
      />

      {/* Labels fixos com animação de fade e transição de cor */}
      <span
        className={`divider-label ${mounted ? "divider-visible" : ""}`}
        style={{
          color: currentLabelColor,
          top: "calc(48px + 0px)",
          left: "48px",
          transitionDelay: "0.5s",
          transition: "opacity 0.5s ease-in-out, color 0.5s ease-in-out",
        }}
      >
        {topLabel}
      </span>
      <span
        className={`divider-label ${mounted ? "divider-visible" : ""}`}
        style={{
          color: currentLabelColor,
          top: "calc(50% + 10px)",
          left: "48px",
          transform: "translateY(-50%)",
          transitionDelay: "2.5s",
          transition: "opacity 2.5s ease-in-out, color 2.5s ease-in-out",
        }}
      >
        {middleLabel}
      </span>
      <span
        className={`divider-label ${mounted ? "divider-visible" : ""}`}
        style={{
          color: currentLabelColor,
          bottom: "calc(48px - 20px)",
          left: "48px",
          transitionDelay: "5s",
          transition: "opacity 5s ease-in-out, color 5s ease-in-out",
        }}
      >
        {bottomLabel}
      </span>

      {children}
    </>
  );
};

export default DividersLayout;
