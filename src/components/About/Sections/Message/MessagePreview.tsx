import Link from "next/link";
import Image from "next/image";
import { MouseEvent, useRef, useState } from "react";
import GridContainer from "@/components/GridContainer";
import View from "./View";
import { motion } from "framer-motion";
import { cubicBezier } from "framer-motion";

export const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

export const containerStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      ease: easeExpo,
      duration: 1,
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

export const itemFadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { ease: easeExpo, duration: 0.75 },
  },
};

export type CasePreviewProps = {
  title: string;
  cover: string;
  uid: string;
  /** novo: três colunas com logo e texto */
  items: { logo: string; text: string }[];
};

export default function MessagePreview({
  title,
  cover,
  uid,
  items,
}: CasePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <Link href={`/cases/${uid}`}>
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative overflow-hidden"
        variants={containerStagger}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.6, once: false }}
      >
        <GridContainer cover={cover} cols={6} rows={2}>
          {/* Título — mantém exatamente sua config */}
          <motion.h2
            variants={itemFadeUp}
            initial={false}
            className="col-span-6 text-[#C6C4C4] leading-tight break-words hyphens-auto text-[7.407vh] text-left"
          >
            {title}
          </motion.h2>

          {/* Grid 3 colunas: logo em cima, texto abaixo */}
          <div
            className="pt-[80px] px-[19.63vh] col-span-6 row-start-2 h-full grid grid-cols-1 md:grid-cols-3 gap-x-[15.926vh] gap-y-8 items-start overflow-hidden"
          >
            {items.slice(0, 3).map((it, idx) => (
              <motion.div
                key={idx}
                variants={itemFadeUp}
                className="flex flex-col items-start"
              >
                <div className="w-full flex items-center md:items-start justify-start">
                  <Image
                    src={it.logo}
                    alt={`logo-${idx + 1}`}
                    width={240}
                    height={120}
                    className="h-auto max-h-[8vh] w-auto max-w-[9.259vh] object-contain"
                    priority={idx === 0}
                  />
                </div>

                <p
                  className="mt-4 text-[#C6C4C4] whitespace-pre-line text-[1.667vh]"
                  style={{
                    lineHeight: 1.6,
                  }}
                >
                  {it.text}
                </p>
              </motion.div>
            ))}
          </div>
        </GridContainer>

        {/* Callout segue o mouse */}
        <motion.div
          variants={itemFadeUp}
          className="pointer-events-none absolute z-50"
          style={{
            left: mousePosition.x,
            top: mousePosition.y,
            transform: "translate(-50%, -50%)",
          }}
        >
          <View />
        </motion.div>
      </motion.div>
    </Link>
  );
}
