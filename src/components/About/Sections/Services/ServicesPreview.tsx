import Link from "next/link";
import Image from "next/image";
import { MouseEvent, useRef, useState } from "react";
import GridContainer from "@/components/GridContainer";
import View from "./View";
import { motion, cubicBezier } from "framer-motion";
import ColumnsCarousel from "../../Components/ColumnsCarousel/ColumnsCarousel";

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

export type ServicesPreviewProps = {
  uid: string;
  title: string;
  /** imagem que deve aparecer à direita, embaixo */
  sideImage: string;
  /** 3 textos que ficam abaixo do título, em colunas */
  texts_one: [string, string, string];
  texts_two: [string, string, string];
  texts_three: [string, string, string];
};

export default function ServicesPreview({
  uid,
  title,
  sideImage,
  texts_one,
  texts_three,
  texts_two,
}: ServicesPreviewProps) {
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
        {/* Sem background aqui; usamos apenas o grid e posicionamos a imagem */}
        <GridContainer cols={6} rows={2}>
          {/* Título no topo (linha 1), ocupando a largura toda */}
          <motion.h2
            variants={itemFadeUp}
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            className="flex items-end text-[14.81vh] col-span-2 col-start-1 leading-[95%] text-[#737373]"
          >
            {title}
          </motion.h2>

          {/* Textos abaixo do título: linha 2, 3 colunas, à esquerda */}
          <ColumnsCarousel
            className="col-span-4 col-start-1 row-start-2 row-end-3 self-center h-fit -translate-y-[4vh] pr-[4vh]"
            pages={[
              // página 1
              texts_one,
              // página 2
              texts_two,
              // página 3 (se quiser só 2 colunas, deixe a 3ª vazia)
              texts_three,
            ]}
          />

          {/* Imagem na direita, parte inferior (linha 2, colunas 5-6) */}
          <motion.div
            variants={itemFadeUp}
            className="col-span-2 col-start-5 row-start-2 flex items-end justify-end pointer-events-none"
          >
            <div className="relative w-[28vw] max-w-[87.963vh] min-w-[87.963vh] aspect-[4/3] flex items-center justify-center">
              {/* Halo circular com blur em volta */}
              <div
                className="absolute inset-0 z-0 flex items-center justify-center"
                style={{
                  filter: "blur(60px)",
                }}
              >
                <div
                  className="w-[85%] aspect-square rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 70%)",
                  }}
                />
              </div>

              {/* Imagem principal */}
              <div className="relative z-10 w-full h-full">
                <Image
                  src={sideImage}
                  alt="ilustração serviços"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </GridContainer>

        {/* Callout seguindo o mouse (se quiser manter) */}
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
