// components/CasesShell.tsx
"use client";

import { DividersProvider } from "@/contexts/DividersContext";
import DividersLayout from "@/components/DividersLayout";
import { motion, cubicBezier } from "framer-motion";
import React from "react";

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06, ease: easeExpo },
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
  topLabel?: string;
  middleLabel?: string;
  bottomLabel?: string;
  isHidden?: boolean;
  children: React.ReactNode;
};

export default function DividersShell({
  activeIndex = 0,
  topLabel: topLabelProp,
  middleLabel: middleLabelProp,
  bottomLabel: bottomLabelProp,
  isHidden,
  children,

}: CasesShellProps) {
  // Usa as props customizadas ou fallback para os valores baseados no activeIndex
  const topLabel =
    topLabelProp ?? (activeIndex === 0 ? "orchestrating" : "orchestrating");
  const middleLabel =
    middleLabelProp ?? (activeIndex === 0 ? "the transition" : "transition");
  const bottomLabel =
    bottomLabelProp ?? (activeIndex === 0 ? "to the future" : "to the future");

  return (
    <DividersProvider>
      {/* 🔼 1) Elevar z-index para ficar acima do conteúdo */}
      <div className="pointer-events-none fixed inset-0 z-[30] select-none">
        {/* 🔽 2) Garantir altura total para o wrapper das linhas */}
        <motion.div
          className="absolute inset-0 h-dvh w-screen"
          variants={container}
          initial="hidden"
          animate="show"
          key={activeIndex}
        >
          {/* Se o DividersLayout aceitar className, passe explicitamente full-bleed */}
          <div className="relative h-full w-full">
            <DividersLayout
              topLabel={
                <motion.span
                  variants={labelItem}
                  className="tracking-wide lowercase"
                >
                  {topLabel}
                </motion.span>
              }
              middleLabel={
                <motion.span
                  variants={labelItem}
                  className="tracking-wide lowercase"
                >
                  {middleLabel}
                </motion.span>
              }
              bottomLabel={
                <motion.span
                  variants={labelItem}
                  className="tracking-wide lowercase"
                >
                  {bottomLabel}
                </motion.span>
              }
              isHidden={isHidden}
              >
              {/* 3) Se seu DividersLayout ainda precisa de children para "existir",
                  manter um filler invisível garante altura. */}
              <div className="h-dvh w-screen" />
            </DividersLayout>
          </div>
        </motion.div>
      </div>

      {/* Conteúdo dos cases (fica abaixo das linhas por causa do z-index) */}
      <div className="relative z-[10] w-screen h-dvh m-0 p-0">{children}</div>
    </DividersProvider>
  );
}
