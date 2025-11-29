"use client";

import { useDividers } from "@/contexts/DividersContext";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ReactNode, useRef } from "react";
import { twMerge } from "tailwind-merge";

type GridItemProps = {
  children: ReactNode;
  colStart?: number;
  colEnd?: number;
  colSpan?: number;
  rowStart?: number;
  rowEnd?: number;
  rowSpan?: number;
  className?: string;
  onWheel?: React.WheelEventHandler<HTMLDivElement>;
};

type GridContainerProps = {
  children: ReactNode;
  coverType?: "image" | "video";
  cover?: string;
  cols?: number;
  invert?: boolean;
  rows?: number;
  className?: string;
  textMiddle?: boolean;
  coverOpacity?: number;
  fullWidth?: boolean;
  /** 🔹 se true, anima o cover entrando da direita com fade */
  visible?: boolean;
  /** 🔹 se true, anima o cover entrando da direita com fade */
  animateCover?: boolean;
  /** 🔹 chave para o AnimatePresence detectar troca de cover */
  coverKey?: string | number;
  /** 🔹 se true, remove transição de opacidade (aparece instantaneamente) */
  noCoverTransition?: boolean;
};

const variantColors = {
  primary: "#C6C4C4",
  secondary: "#737373",
};

export function GridItem({
  children,
  colStart,
  colEnd,
  colSpan,
  rowStart,
  rowEnd,
  rowSpan,
  className = "",
  onWheel,
}: GridItemProps) {
  const { variant } = useDividers();
  const ref = useRef(null);

  // ✅ Sempre usa a cor correspondente ao variant atual do contexto
  const targetColor = variantColors[variant];

  const gridStyle: React.CSSProperties = {
    ...(colStart && colSpan && { gridColumn: `${colStart} / span ${colSpan}` }),
    ...(colStart &&
      colEnd &&
      !colSpan && { gridColumn: `${colStart} / ${colEnd}` }),
    ...(colStart && !colEnd && !colSpan && { gridColumnStart: colStart }),
    ...(colEnd && !colStart && !colSpan && { gridColumnEnd: colEnd }),
    ...(colSpan && !colStart && !colEnd && { gridColumn: `span ${colSpan}` }),

    ...(rowStart && rowSpan && { gridRow: `${rowStart} / span ${rowSpan}` }),
    ...(rowStart &&
      rowEnd &&
      !rowSpan && { gridRow: `${rowStart} / ${rowEnd}` }),
    ...(rowStart && !rowEnd && !rowSpan && { gridRowStart: rowStart }),
    ...(rowEnd && !rowStart && !rowSpan && { gridRowEnd: rowEnd }),
    ...(rowSpan && !rowStart && !rowEnd && { gridRow: `span ${rowSpan}` }),
    // ✅ Define a cor diretamente no style para garantir renderização correta
    color: targetColor,
  };

  const mergedClasses = twMerge("text-lg leading-5", className);

  return (
    <motion.div
      ref={ref}
      className={mergedClasses}
      style={gridStyle}
      animate={{ color: targetColor }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      onWheel={onWheel}
    >
      {children}
    </motion.div>
  );
}

export default function GridContainer({
  children,
  cover,
  invert,
  coverType,
  cols = 6,
  rows = 2,
  className = "",
  textMiddle = true,
  coverOpacity,
  fullWidth = false,
  animateCover = false,
  coverKey,
  visible = true,
  noCoverTransition = false,
}: GridContainerProps) {
  return (
    <div
      className={`relative ${
        fullWidth ? "w-screen" : "w-full"
      } h-dvh overflow-hidden bg-black`}
    >
      {cover &&
        (animateCover ? (
          // 🔹 Versão animada: vem da direita com fade e sai pra esquerda
          <AnimatePresence mode="wait">
            <motion.div
              key={coverKey ?? cover}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: coverOpacity ?? 1 }}
              exit={{ y: -80, opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              {coverType === "video" ? (
                <video
                  className={`absolute inset-0 object-cover w-full h-full ${
                    invert ? "-scale-x-100" : ""
                  }`}
                  src={cover}
                  style={{ opacity: coverOpacity ?? 1 }}
                  autoPlay
                  loop
                  muted
                  playsInline
                  disablePictureInPicture
                />
              ) : (
                <Image
                  className={`object-cover w-full h-full ${
                    invert ? "-scale-x-100" : ""
                  }`}
                  style={{ opacity: coverOpacity ?? 1 }}
                  src={cover}
                  alt="Background Cases"
                  fill
                  priority
                  sizes="100vw"
                  unoptimized
                />
              )}
            </motion.div>
          </AnimatePresence>
        ) : (
          // 🔹 Versão estática: comportamento antigo
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: visible ? (coverOpacity ?? 1) : 0 }}
            transition={noCoverTransition ? { duration: 0 } : { duration: 0.8, ease: "easeInOut" }}
          >
            {coverType === "video" ? (
              <video
                className={`absolute inset-0 object-cover w-full h-full ${
                  invert ? "-scale-x-100" : ""
                }`}
                src={cover}
                autoPlay
                loop
                muted
                playsInline
                disablePictureInPicture
              />
            ) : (
              <Image
                className="object-cover w-full h-full"
                src={cover}
                alt="Background Cases"
                fill
                priority
                sizes="100vw"
                unoptimized
              />
            )}
          </motion.div>
        ))}

      <div className={`absolute inset-0 z-10 px-4 md:px-12 ${className}`}>
        <div
          className={`grid w-full h-full ${
            textMiddle ? "items-center" : "items-end"
          }`}
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
