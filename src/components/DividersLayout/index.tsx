import { useDividers } from "@/contexts/DividersContext";
import { cubicBezier, motion } from "framer-motion";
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

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

const labelWrapperVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: easeExpo,
      delay: 1.0,
      delayChildren: 1.0,
    },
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
    let lastShouldHide = false;

    const checkHiddenSections = () => {
      const sections = document.querySelectorAll("section[data-hide-dividers='true']");
      const viewportHeight = window.innerHeight;
      const viewportCenter = viewportHeight / 2;

      let shouldHide = false;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();

        // Verifica se o centro do viewport está dentro da seção
        const sectionContainsCenter = rect.top <= viewportCenter && rect.bottom >= viewportCenter;

        if (sectionContainsCenter) {
          shouldHide = true;
        }
      });

      // Só atualiza se mudou
      if (shouldHide !== lastShouldHide) {
        lastShouldHide = shouldHide;
        setShouldHideBySection(shouldHide);
      }
    };

    // Verifica a cada frame para detectar mudanças de transform
    let animationId: number;
    const animate = () => {
      checkHiddenSections();
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  if (isHidden) {
    return <>{children}</>;
  }

  const hiddenOpacity = shouldHideBySection ? 0 : 1;

  return (
    <>
      {/* Linhas fixas, sempre visíveis */}
      <motion.div
        className="divider-line"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: easeExpo, delay: 0 }}
        style={{
          backgroundColor: currentDividerColor,
          top: `${spacing}px`,
          left: `${spacing}px`,
          right: `${spacing}px`,
          transformOrigin: "left",
        }}
      />
      <motion.div
        className="divider-line"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: easeExpo, delay: 0.2 }}
        style={{
          backgroundColor: currentDividerColor,
          top: "50%",
          left: `${spacing}px`,
          right: `${spacing}px`,
          transformOrigin: "left",
          // translateY is handled by CSS or we need to add it here?
          // Original style had transform: "translateY(-50%)".
          // If we use scaleX, we must preserve translateY.
          // framer-motion handles transform merging, but let's be safe.
          // We can put translateY in style or initial/animate.
        }}
        // We need to handle translateY(-50%) along with scaleX.
        // framer-motion's style prop handles it if we don't overwrite 'transform'.
        // But we are animating scaleX.
        // Better to use 'y: "-50%"' in initial/animate if possible, or just rely on CSS if it's not conflicting.
        // CSS .divider-line doesn't have transform.
        // Inline style had transform: "translateY(-50%)".
        // So we should add y: "-50%" to initial and animate.
      />
      <motion.div
        className="divider-line mb-4 md:mb-0"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: easeExpo, delay: 0.4 }}
        style={{
          backgroundColor: currentDividerColor,
          bottom: `${spacing}px`,
          left: `${spacing}px`,
          right: `${spacing}px`,
          transformOrigin: "left",
        }}
      />

      {/* Labels fixos */}
      <motion.span
        className="divider-label"
        variants={labelWrapperVariants}
        style={{
          color: currentLabelColor,
          top: `${spacing}px`,
          left: `${spacing}px`,
          opacity: hiddenOpacity,
        }}
      >
        {topLabelNode}
      </motion.span>
      <motion.span
        className="divider-label"
        variants={labelWrapperVariants}
        style={{
          color: currentLabelColor,
          top: "calc(50% + 10px)",
          left: `${spacing}px`,
          transform: "translateY(-50%)", // CSS transform
        }}
      >
        {middleLabelNode}
      </motion.span>
      <motion.span
        className="divider-label pb-4 md:pb-0"
        variants={labelWrapperVariants}
        style={{
          color: currentLabelColor,
          bottom: `calc(${spacing}px - 20px)`,
          left: `${spacing}px`,
          opacity: hiddenOpacity,
        }}
      >
        {bottomLabelNode}
      </motion.span>

      {children}
    </>
  );
};

export default DividersLayout;
