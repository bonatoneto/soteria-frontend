"use client";

import { MouseEvent, useRef, useState } from "react";
import GridContainer, { GridItem } from "@/components/GridContainer";
import View from "../Tech/View";
import { motion } from "framer-motion";
import { cubicBezier } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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

export default function ContactUs({
  title,
  text,
  cover,
  uid,
}: CasePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [collaborators, setCollaborators] = useState("selecione a quantidade");

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden"
      variants={containerStagger}
      initial="hidden"
      whileInView="show"
      viewport={{ amount: 0.6, once: false }}
    >
      <GridContainer cover={cover} cols={12} rows={2} textMiddle={false}>
        {/* Título - fica na row 1, alinhado embaixo */}
        <GridItem colSpan={12} rowStart={1} className="self-end pb-8">
          <motion.h2
            variants={itemFadeUp}
            initial={false}
            className="w-full text-[#737373] text-[clamp(2rem,14.81vh,14.81vh)] leading-none"
            style={{ letterSpacing: "-0.02em" }}
          >
            {title}
          </motion.h2>
        </GridItem>

        {/* Formulário - começa na row 2 */}
        <GridItem
          colSpan={12}
          rowStart={2}
          className="w-full self-start pt-8 col-start-1 lg:col-start-2"
        >
          <div className="flex flex-col gap-4 w-full">
            {/* Primeira linha - Nome e Posição lado a lado no mobile */}
            <motion.div
              variants={itemFadeUp}
              className="text-[clamp(0.75rem,2.222vh,2.222vh)] flex flex-wrap gap-4 md:gap-2"
            >
              <div className="flex gap-2 items-center flex-1 min-w-[140px]">
                <label className="shrink-0 text-sm md:text-base">
                  Meu nome é
                </label>
                <input
                  type="text"
                  placeholder="seu nome"
                  className="flex-1 min-w-[80px] md:w-32 bg-transparent border-b border-current outline-none text-sm md:text-base"
                />
              </div>

              <div className="flex gap-2 items-center flex-1 min-w-[140px]">
                <label className="shrink-0 text-sm md:text-base">
                  E eu sou
                </label>
                <input
                  type="text"
                  placeholder="sua posição"
                  className="flex-1 min-w-[80px] md:w-32 bg-transparent border-b border-current outline-none text-sm md:text-base"
                />
              </div>

              <div className="flex gap-2 items-center w-full md:w-auto">
                <label className="shrink-0 text-sm md:text-base">na</label>
                <input
                  type="text"
                  placeholder="nome da empresa"
                  className="flex-1 md:w-32 bg-transparent border-b border-current outline-none text-sm md:text-base"
                />
              </div>

              <div className="flex gap-2 items-center w-full md:w-auto">
                <label className="shrink-0 text-sm md:text-base">. Temos</label>
                <select
                  name="collaborators"
                  value={collaborators}
                  className="flex-1 md:w-48 bg-transparent border-b border-current outline-none text-sm md:text-base"
                  onChange={(e) => setCollaborators(e.target.value)}
                >
                  <option value="selecione a quantidade">Selecione</option>
                  <option value="1-10">1-10</option>
                  <option value="11-50">11-50</option>
                  <option value="51-100">51-100</option>
                  <option value="100+">100+</option>
                </select>
              </div>
            </motion.div>

            {/* Segunda linha - Descrição */}
            <motion.div
              variants={itemFadeUp}
              className="text-[clamp(0.75rem,2.222vh,2.222vh)] flex"
            >
              <div className="flex gap-2 items-center w-full">
                <label className="shrink-0 text-sm md:text-base">
                  colaboradores e gostaríamos de falar sobre
                </label>
                <input
                  type="text"
                  placeholder="descrição breve"
                  className="flex-1 md:w-72 bg-transparent border-b border-current outline-none text-sm md:text-base"
                />
              </div>
            </motion.div>

            {/* Email e Telefone - lado a lado no mobile */}
            <motion.div
              variants={itemFadeUp}
              className="text-[clamp(0.75rem,2.222vh,2.222vh)] flex flex-wrap gap-4 md:gap-2"
            >
              <div className="flex gap-2 items-center flex-1 min-w-[140px]">
                <label className="shrink-0 text-sm md:text-base">E-mail</label>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="flex-1 min-w-[80px] md:w-32 bg-transparent border-b border-current outline-none text-sm md:text-base"
                />
              </div>

              <div className="flex gap-2 items-center flex-1 min-w-[150px]">
                <label className="shrink-0 text-sm md:text-base">
                  Telefone
                </label>
                <input
                  type="tel"
                  placeholder="+55 (11) 99999-9999"
                  className="flex-1 min-w-[100px] md:w-52 bg-transparent border-b border-current outline-none text-sm md:text-base"
                />
              </div>
            </motion.div>

            {/* Botão Enviar */}
            <motion.div variants={itemFadeUp} className="flex mt-4">
              <button className="h-12 px-6 bg-[#C6C4C4] text-black text-sm md:text-base lg:text-[1.481vh] hover:bg-white transition-colors">
                Enviar
              </button>
              <div className="w-12 h-12 bg-[#464646] flex items-center justify-center">
                <ArrowUpRight color="#C6C4C4" />
              </div>
            </motion.div>

            {/* Política de Privacidade */}
            <motion.p
              variants={itemFadeUp}
              className="text-[clamp(0.7rem,1.667vh,1.667vh)] text-[#737373] mt-4 lg:mt-56"
            >
              Ao clicar no botão "Enviar", concordo com a Política de
              Privacidade.
            </motion.p>
          </div>
        </GridItem>
      </GridContainer>

      {/* Cursor customizado */}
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
  );
}
