import Link from "next/link";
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
      // controla o escalonamento dos filhos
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
    transition: {
      ease: easeExpo,
      duration: 0.75,
    },
  },
};

export type CasePreviewProps = {
  title: string;
  text: string;
  cover: string;
  uid: string;
};

export default function InitialPreview({
  title,
  text,
  cover,
  uid,
}: CasePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });
  };

  return (
    <Link href={`/cases/${uid}`}>
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative overflow-hidden"
        // dispara assim que o slide entrar bem visível na tela
        variants={containerStagger}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.6, once: false }}
      >
        <GridContainer cover={cover}>
          <motion.h2
            variants={itemFadeUp}
            initial={false}
            className="w-full flex items-end text-[#C6C4C4] whitespace-nowrap text-[14.81vh] leading-none"
            style={{ letterSpacing: "-0.02em" }}
          >
            {title}
          </motion.h2>

          <motion.p
            variants={itemFadeUp}
            className="text-[1.667vh] col-span-2 col-start-5 row-start-2 row-end-3 place-self-center"
          >
            {text}
          </motion.p>
        </GridContainer>

        {/* Botão/Callout também entra no stagger */}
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
