import Link from "next/link";
import { MouseEvent, useRef, useState } from "react";
import GridContainer from "@/components/GridContainer";
import View from "./View";
import { motion } from "framer-motion";
import { cubicBezier } from "framer-motion";
import Image from "next/image";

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

export default function EspecialistPreview({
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
        variants={containerStagger}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.6, once: false }}
      >
        {/* Imagem de fundo no mobile - posicionada absolutamente */}
        <motion.div
          variants={itemFadeUp}
          className="absolute inset-0 lg:hidden z-0"
        >
          <Image
            src={cover}
            alt={title}
            fill
            className="object-contain"
            priority
          />
          {/* Overlay escuro para dar destaque ao texto */}
          <div className="absolute inset-0 bg-black/50"></div>
        </motion.div>

        {/* NÃO mande mais 'cover' para virar BG */}
        <GridContainer cols={12} rows={2}>
          {/* Título à esquerda - 4 colunas de 12 */}
          <motion.h2
            variants={itemFadeUp}
            initial={false}
            className="flex items-end text-[14.81vh] col-span-4 col-start-1 leading-[95%] text-[#737373] relative z-10"
          >
            {title}
          </motion.h2>

          {/* Texto no meio - 5 colunas de 12 (equivalente a 2.5 de 6) */}
          <div className="col-span-8 lg:col-span-5 col-start-1 lg:col-start-3 row-start-2 row-end-2 place-self-center relative z-10">
            <motion.div
              variants={itemFadeUp}
              className="mb-[110px] relative max-h-[38vh] pr-3 text-[#737373] break-words hyphens-auto custom-scroll"
              onWheel={(e) => {
                const el = e.currentTarget;
                const atTop = el.scrollTop === 0;
                const atBottom =
                  el.scrollHeight - el.scrollTop === el.clientHeight;
                const goingUp = e.deltaY < 0;
                const goingDown = e.deltaY > 0;
                if ((goingUp && !atTop) || (goingDown && !atBottom))
                  e.stopPropagation();
              }}
            >
              <p className="whitespace-pre-line text-[clamp(0.75rem,0.75vw,1.125rem)]">
                {text}
              </p>
            </motion.div>
          </div>

          {/* Imagem à direita - 4 colunas de 12 - APENAS NO DESKTOP */}
          <motion.div
            variants={itemFadeUp}
            className="hidden lg:block col-start-9 col-span-4 row-start-1 row-end-3 lg:justify-self-end lg:self-center relative h-screen w-full"
          >
            <Image
              src={cover}
              alt={title}
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </GridContainer>

        {/* Callout que segue o mouse */}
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
