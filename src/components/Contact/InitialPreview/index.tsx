import Link from "next/link";
import { MouseEvent, useRef, useState } from "react";
import GridContainer from "@/components/GridContainer";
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
          className="w-full flex items-end text-[#737373] text-[clamp(2rem,14.81vh,14.81vh)] leading-none px-4 lg:px-0"
          style={{ letterSpacing: "-0.02em" }}
        >
          {title}
        </motion.h2>

        {/* Desktop: Layout original */}
        <div className="gap-4 flex-col lg:flex col-span-1 col-start-1 lg:col-start-2 row-start-2 row-end-2 place-self-start">
          <motion.div
            variants={itemFadeUp}
            className="pt-8 text-[2.222vh] flex"
          >
            <div className="flex gap-2 items-center justify-start">
              <label className="text-nowrap">Meu nome é</label>
              <input
                type="text"
                name=""
                id=""
                placeholder="seu nome"
                className="w-32 overflow-auto"
              />
            </div>

            <div className="flex gap-2 items-center justify-start">
              <label className="text-nowrap">E eu sou</label>
              <input
                type="text"
                name=""
                id=""
                placeholder="sua posição"
                className="w-32 overflow-auto"
              />
            </div>

            <div className="flex gap-2 items-center justify-start">
              <label className="text-nowrap">na</label>
              <input
                type="text"
                name=""
                id=""
                placeholder="nome da empresa"
                className="w-32 overflow-auto"
              />
            </div>

            <div className="flex gap-2 items-center justify-start">
              <label className="text-nowrap">. Temos</label>
              <select
                name="collaborators"
                id="collaborators"
                value={collaborators}
                className="w-32 overflow-auto"
                onChange={(e) => setCollaborators(e.target.value)}
              >
                <option value="selecione a quantidade">
                  Selecione a quantidade
                </option>
                <option value="1-10">1-10</option>
                <option value="11-50">11-50</option>
                <option value="51-100">51-100</option>
                <option value="100+">100+</option>
              </select>
            </div>
          </motion.div>

          <motion.div variants={itemFadeUp} className="text-[2.222vh] flex">
            <div className="flex gap-2 items-center justify-start">
              <label className="text-nowrap">
                colaboradores e gostaríamos de falar sobre
              </label>
              <input
                type="text"
                name=""
                id=""
                className="w-32 overflow-auto"
                placeholder="breve descrição do seu projeto ou desafio"
              />
            </div>
          </motion.div>

          <motion.div variants={itemFadeUp} className="text-[2.222vh] flex">
            <div className="flex gap-2 items-center justify-start">
              <label className="text-nowrap">Meu e-mail corporativo é</label>
              <input
                type="text"
                name=""
                id=""
                placeholder="seu@email.com"
                className="w-32 overflow-auto"
              />
            </div>

            <div className="flex gap-2 items-center justify-start">
              <label className="text-nowrap">e meu telefone é</label>
              <input
                type="text"
                name=""
                id=""
                className="w-32 overflow-auto"
                placeholder="+55 (11) 99999 - 9999"
              />
            </div>
          </motion.div>

          <motion.div variants={itemFadeUp} className="flex">
            <button className="w-[7.037vh] h-[4.444vh] bg-[#C6C4C4] text-black text-[1.481vh]">
              Enviar
            </button>
            <div className="w-[4.806vh] h-[4.444vh] bg-[#464646] flex items-center justify-center">
              <ArrowUpRight color="#C6C4C4" />
            </div>
          </motion.div>

          <motion.p className="text-[1.667vh] text-[#737373] flex mt-56 text-nowrap">
            Ao clicar no botão "Enviar", concordo com a Política de Privacidade.
          </motion.p>
        </div>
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
  );
}
