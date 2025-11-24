"use client";
import { useDividers } from "@/contexts/DividersContext";
import React, { useEffect, useState } from "react";
import "./styles.css";

interface DividersLayoutProps {
  children: React.ReactNode;
  topLabel?: React.ReactNode;
  middleLabel?: React.ReactNode;
  bottomLabel?: React.ReactNode;
  isHidden?: boolean;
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
  isHidden = false,
}) => {
  const [spacing, setSpacing] = useState(48);
  const { variant, topLabel, middleLabel, bottomLabel } = useDividers();

  const [customDividerColor, setCustomDividerColor] = useState<string | null>(
    null
  );
  const [customLabelColor, setCustomLabelColor] = useState<string | null>(null);
  const [shouldHideBySection, setShouldHideBySection] = useState(false);

  const { dividerColor, labelColor } = variantStyles[variant];

  const currentDividerColor = customDividerColor ?? dividerColor;
  const currentLabelColor = customLabelColor ?? labelColor;

  const topLabelNode = topLabelProp ?? topLabel;
  const middleLabelNode = middleLabelProp ?? middleLabel;
  const bottomLabelNode = bottomLabelProp ?? bottomLabel;

  useEffect(() => {
    const updateSpacing = () => {
      if (window.innerWidth < 768) {
        setSpacing(16);
      } else {
        setSpacing(48);
      }
    };

    updateSpacing();
    window.addEventListener("resize", updateSpacing);

    return () => {
      window.removeEventListener("resize", updateSpacing);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const section = entry.target as HTMLElement;
            const newDividerColor = section.getAttribute("data-divider-color");
            const newLabelColor = section.getAttribute("data-label-color");

            // Só atualiza se a section tiver o atributo definido
            // Isso evita reset para cores padrão quando section não tem o atributo
            if (section.hasAttribute("data-divider-color")) {
              setCustomDividerColor(newDividerColor || null);
            }

            if (section.hasAttribute("data-label-color")) {
              setCustomLabelColor(newLabelColor || null);
            }
          }
        });
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
        rootMargin: "-20% 0px -20% 0px",
      }
    );

    const sections = document.querySelectorAll("section");
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const visibleHiddenSections = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        const isMobile = window.innerWidth < 768;
        const threshold = isMobile ? 0.3 : 0.5;

        entries.forEach((entry) => {
          const section = entry.target as HTMLElement;
          const wantsHide = section.getAttribute("data-hide-dividers") === "true";
          const isVisibleEnough =
            entry.isIntersecting && entry.intersectionRatio >= threshold;

          if (!wantsHide) return;

          if (isVisibleEnough) {
            visibleHiddenSections.add(section);
          } else {
            visibleHiddenSections.delete(section);
          }
        });

        setShouldHideBySection(visibleHiddenSections.size > 0);
      },
      {
        threshold: [0, 0.3, 0.5, 0.75, 1],
        rootMargin: "-15% 0px -15% 0px",
      }
    );

    const sections = document.querySelectorAll("section");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  if (isHidden) {
    return <>{children}</>;
  }
  if (shouldHideBySection) {
    return <>{children}</>;
  }

  return (
    <>
      {/* Linhas fixas, sempre visíveis */}
      <div
        className="divider-line divider-visible"
        style={{
          backgroundColor: currentDividerColor,
          top: `${spacing}px`,
          left: `${spacing}px`,
          right: `${spacing}px`,
        }}
      />
      <div
        className="divider-line divider-visible"
        style={{
          backgroundColor: currentDividerColor,
          top: "50%",
          left: `${spacing}px`,
          right: `${spacing}px`,
          transform: "translateY(-50%)",
        }}
      />
      <div
        className="divider-line divider-visible mb-4 md:mb-0"
        style={{
          backgroundColor: currentDividerColor,
          bottom: `${spacing}px`,
          left: `${spacing}px`,
          right: `${spacing}px`,
        }}
      />

      {/* Labels fixos, sempre visíveis, sem animação */}
      <span
        className="divider-label divider-visible"
        style={{
          color: currentLabelColor,
          top: `${spacing}px`,
          left: `${spacing}px`,
        }}
      >
        {topLabelNode}
      </span>
      <span
        className="divider-label divider-visible"
        style={{
          color: currentLabelColor,
          top: "calc(50% + 10px)",
          left: `${spacing}px`,
          transform: "translateY(-50%)",
        }}
      >
        {middleLabelNode}
      </span>
      <span
        className="divider-label divider-visible pb-4 md:pb-0"
        style={{
          color: currentLabelColor,
          bottom: `calc(${spacing}px - 20px)`,
          left: `${spacing}px`,
        }}
      >
        {bottomLabelNode}
      </span>

      {children}
    </>
  );
};

export default DividersLayout;
