// components/CasesShell.tsx
"use client";

import DividersLayout from "@/components/DividersLayout";
import { DividersProvider } from "@/contexts/DividersContext";
import { cubicBezier, motion } from "framer-motion";
import React from "react";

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

type CasesShellProps = {
  activeIndex?: number;
  topLabel?: React.ReactNode;
  middleLabel?: React.ReactNode;
  bottomLabel?: React.ReactNode;
  children: React.ReactNode;
  isHidden?: boolean;
};

export default function CasesShell({
  activeIndex = 0,
  topLabel: topLabelProp,
  middleLabel: middleLabelProp,
  bottomLabel: bottomLabelProp,
  isHidden,
  children,
}: CasesShellProps) {
  // Usa as props customizadas ou fallback para os valores baseados no activeIndex
  const topLabel =
    topLabelProp ?? (activeIndex === 0 ? "orchestrating" : "crafted");
  const middleLabel =
    middleLabelProp ?? (activeIndex === 0 ? "the transition" : "experiences");
  const bottomLabel =
    bottomLabelProp ?? (activeIndex === 0 ? "to the future" : "that matter");

  return (
    <DividersProvider>
      <div className="pointer-events-none fixed inset-0 z-30 select-none">
        <motion.div
          className="absolute inset-0 h-dvh w-screen"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {/* Se o DividersLayout aceitar className, passe explicitamente full-bleed */}
          <div className="relative h-full w-full">
            <DividersLayout
              topLabel={
                <motion.span
                  variants={labelItem}
                  className="tracking-wide lowercase whitespace-nowrap"
                >
                  {topLabel}
                </motion.span>
              }
              middleLabel={
                <motion.span
                  variants={labelItem}
                  className="tracking-wide lowercase whitespace-nowrap"
                >
                  {middleLabel}
                </motion.span>
              }
              bottomLabel={
                <motion.span
                  variants={labelItem}
                  className="tracking-wide lowercase whitespace-nowrap"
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

      {/* Conteúdo dos cases (fica abaixo das linhas por causa do z-index) */}
      <div className="relative z-10 w-screen h-dvh m-0 p-0">{children}</div>
    </DividersProvider>
  );
}
