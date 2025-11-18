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

const DividersLayout: React.FC<DividersLayoutProps> = ({
  children,
  topLabel: topLabelProp,
  middleLabel: middleLabelProp,
  bottomLabel: bottomLabelProp,
}) => {
  const [mounted, setMounted] = useState(false);
  const [spacing, setSpacing] = useState(48);
  const { variant, topLabel, middleLabel, bottomLabel } = useDividers();

  // ✅ Estados locais para cores customizadas de seções específicas
  const [customDividerColor, setCustomDividerColor] = useState<string | null>(null);
  const [customLabelColor, setCustomLabelColor] = useState<string | null>(null);

  // ✅ Cores derivadas do variant atual do contexto
  const { dividerColor, labelColor } = variantStyles[variant];

  // ✅ Usa cores customizadas se existirem, senão usa as do variant
  const currentDividerColor = customDividerColor ?? dividerColor;
  const currentLabelColor = customLabelColor ?? labelColor;

  const topLabelNode = topLabelProp ?? topLabel;
  const middleLabelNode = middleLabelProp ?? middleLabel;
  const bottomLabelNode = bottomLabelProp ?? bottomLabel;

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
    // Define o espaçamento responsivo
    const updateSpacing = () => {
      if (window.innerWidth < 768) {
        setSpacing(16); // mobile
      } else {
        setSpacing(48); // tablet e desktop
      }
    };

    updateSpacing();
    window.addEventListener("resize", updateSpacing);

    return () => {
      window.removeEventListener("resize", updateSpacing);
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

            // ✅ Se a seção tem cores customizadas, usa elas; senão limpa (para usar as do variant)
            if (newDividerColor) {
              setCustomDividerColor(newDividerColor);
            } else {
              setCustomDividerColor(null);
            }

            if (newLabelColor) {
              setCustomLabelColor(newLabelColor);
            } else {
              setCustomLabelColor(null);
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
  }, []); // ✅ Array vazio - observer não precisa ser recriado

  return (
    <>
      {/* Dividers fixos com animação de fade e transição de cor */}
      <div
        className={`divider-line ${mounted ? "divider-visible" : ""}`}
        style={{
          backgroundColor: currentDividerColor,
          top: `${spacing}px`,
          left: `${spacing}px`,
          right: `${spacing}px`,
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
          left: `${spacing}px`,
          right: `${spacing}px`,
          transform: "translateY(-50%)",
          transitionDelay: "2.5s",
          transition:
            "opacity 2.5s ease-in-out, background-color 2.5s ease-in-out",
        }}
      />
      <div
        className={`divider-line ${
          mounted ? "divider-visible" : ""
        } mb-4 md:mb-0`}
        style={{
          backgroundColor: currentDividerColor,
          bottom: `${spacing}px`,
          left: `${spacing}px`,
          right: `${spacing}px`,
          transitionDelay: "5s",
          transition: "opacity 5s ease-in-out, background-color 5s ease-in-out",
        }}
      />

      {/* Labels fixos com animação de fade e transição de cor */}
      <span
        className={`divider-label ${mounted ? "divider-visible" : ""}`}
        style={{
          color: currentLabelColor,
          top: `${spacing}px`,
          left: `${spacing}px`,
          transitionDelay: "0.5s",
          transition: "opacity 0.5s ease-in-out, color 0.5s ease-in-out",
        }}
      >
        {topLabelNode}
      </span>
      <span
        className={`divider-label ${mounted ? "divider-visible" : ""}`}
        style={{
          color: currentLabelColor,
          top: "calc(50% + 10px)",
          left: `${spacing}px`,
          transform: "translateY(-50%)",
          transitionDelay: "2.5s",
          transition: "opacity 2.5s ease-in-out, color 2.5s ease-in-out",
        }}
      >
        {middleLabelNode}
      </span>
      <span
        className={`divider-label ${
          mounted ? "divider-visible" : ""
        } pb-4 md:pb-0`}
        style={{
          color: currentLabelColor,
          bottom: `calc(${spacing}px - 20px)`,
          left: `${spacing}px`,
          transitionDelay: "5s",
          transition: "opacity 5s ease-in-out, color 5s ease-in-out",
        }}
      >
        {bottomLabelNode}
      </span>

      {children}
    </>
  );
};

export default DividersLayout;
