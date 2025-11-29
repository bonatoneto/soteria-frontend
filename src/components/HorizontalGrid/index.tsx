// components/HorizontalGrid.tsx
"use client";

import DividersLayout from "@/components/DividersLayout";
import { DividersProvider } from "@/contexts/DividersContext";
import { cubicBezier, motion } from "framer-motion";
import React, { useEffect, useState } from "react";

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.5, ease: easeExpo },
  },
};

const labelItem = {
  hidden: { opacity: 0, y: 6, filter: "blur(3px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: easeExpo },
  },
};

type HorizontalGridProps = {
  activeIndex?: number;
  topLabel?: React.ReactNode;
  middleLabel?: React.ReactNode;
  bottomLabel?: React.ReactNode;
  children: React.ReactNode;
  isHidden?: boolean;
  labelTransitionDelay?: number; // Delay em ms para a transição dos labels
};

export default function HorizontalGrid({
  activeIndex = 0,
  topLabel: topLabelProp,
  middleLabel: middleLabelProp,
  bottomLabel: bottomLabelProp,
  isHidden,
  children,
  labelTransitionDelay = 0,
}: HorizontalGridProps) {
  // Estados para armazenar os labels com delay
  const [displayedTopLabel, setDisplayedTopLabel] = useState(topLabelProp);
  const [displayedMiddleLabel, setDisplayedMiddleLabel] = useState(middleLabelProp);
  const [displayedBottomLabel, setDisplayedBottomLabel] = useState(bottomLabelProp);

  // Atualiza os labels com delay quando as props mudam
  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayedTopLabel(topLabelProp);
      setDisplayedMiddleLabel(middleLabelProp);
      setDisplayedBottomLabel(bottomLabelProp);
    }, labelTransitionDelay);

    return () => clearTimeout(timer);
  }, [topLabelProp, middleLabelProp, bottomLabelProp, labelTransitionDelay]);

  // Usa os labels com delay ou fallback para os valores baseados no activeIndex
  const topLabel =
    displayedTopLabel ?? (activeIndex === 0 ? "orchestrating" : "crafted");
  const middleLabel =
    displayedMiddleLabel ?? (activeIndex === 0 ? "the transition" : "experiences");
  const bottomLabel =
    displayedBottomLabel ?? (activeIndex === 0 ? "to the future" : "that matter");

  return (
    <DividersProvider>
      <div className="pointer-events-none fixed inset-0 z-30 select-none">
        <motion.div
          className="absolute inset-0 h-dvh w-screen"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <div className="relative h-full w-full">
            <DividersLayout
              topLabel={
                <motion.span
                  variants={labelItem}
                  className="tracking-wide text-rp-label lowercase whitespace-nowrap"
                >
                  {topLabel}
                </motion.span>
              }
              middleLabel={
                <motion.span
                  variants={labelItem}
                  className="tracking-wide text-rp-label lowercase whitespace-nowrap"
                >
                  {middleLabel}
                </motion.span>
              }
              bottomLabel={
                <motion.span
                  variants={labelItem}
                  className="tracking-wide text-rp-label leading-[100%] lg:top-0.5 3xl:top-2 4xl:top-4 relative lowercase whitespace-nowrap"
                >
                  {bottomLabel}
                </motion.span>
              }
              isHidden={isHidden}
            >
              <div className="h-dvh w-screen" />
            </DividersLayout>
          </div>
        </motion.div>
      </div>

      {/* Conteúdo (fica abaixo das linhas por causa do z-index) */}
      <div className="relative z-20 w-screen h-dvh m-0 p-0">{children}</div>
    </DividersProvider>
  );
}
