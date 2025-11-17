"use client";

import { useDividers } from "@/contexts/DividersContext";
import { motion, useInView } from "framer-motion";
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
};

type GridContainerProps = {
  children: ReactNode;
  coverType?: "image" | "video";
  cover?: string;
  cols?: number;
  rows?: number;
  className?: string;
  textMiddle?: boolean;
  coverOpacity?: number;
  fullWidth?: boolean;
};

const variantStyles = {
  primary: "text-basic-off-white",
  secondary: "text-basic-gray-02",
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
}: GridItemProps) {
  const { variant } = useDividers();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const gridStyle: React.CSSProperties = {
    ...(colStart && colSpan && { gridColumn: `${colStart} / span ${colSpan}` }),
    ...(colStart && colEnd && !colSpan && { gridColumn: `${colStart} / ${colEnd}` }),
    ...(colStart && !colEnd && !colSpan && { gridColumnStart: colStart }),
    ...(colEnd && !colStart && !colSpan && { gridColumnEnd: colEnd }),
    ...(colSpan && !colStart && !colEnd && { gridColumn: `span ${colSpan}` }),

    ...(rowStart && rowSpan && { gridRow: `${rowStart} / span ${rowSpan}` }),
    ...(rowStart && rowEnd && !rowSpan && { gridRow: `${rowStart} / ${rowEnd}` }),
    ...(rowStart && !rowEnd && !rowSpan && { gridRowStart: rowStart }),
    ...(rowEnd && !rowStart && !rowSpan && { gridRowEnd: rowEnd }),
    ...(rowSpan && !rowStart && !rowEnd && { gridRow: `span ${rowSpan}` }),
  };

  const mergedClasses = twMerge(
    "text-lg leading-5",
    variantStyles[variant],
    className
  );

  const targetColor = variantColors[variant];

  return (
    <motion.div
      ref={ref}
      className={mergedClasses}
      style={gridStyle}
      initial={{ color: "#C6C4C4" }}
      animate={isInView ? { color: targetColor } : { color: "#C6C4C4" }}
      transition={{ duration: 1.0, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function GridContainer({
  children,
  cover,
  coverType,
  cols = 6,
  rows = 2,
  className = "",
  textMiddle = true,
  coverOpacity,
  fullWidth = false
}: GridContainerProps) {
  return (
    <div className={`relative ${fullWidth ? 'w-screen' : 'w-full'} min-h-dvh h-screen overflow-hidden bg-black`}>
      {cover && (
        <>
          {coverType === "video" ? (
            <video
              className="absolute inset-0 object-cover w-full h-full"
              src={cover}
              style={{ opacity: coverOpacity ?? 1 }}
              autoPlay
              loop
              muted
            />
          ) : (
            <Image
              className="object-cover w-full h-full"
              style={{ opacity: coverOpacity ?? 1 }}
              src={cover}
              alt="Background Cases"
              fill
            />
          )}
        </>
      )}
      <div className={`absolute inset-0 z-10 px-4 md:px-12 ${className}`}>
        <div
          className={`grid w-full h-full ${textMiddle ? "items-center" : "items-end"}`}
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
