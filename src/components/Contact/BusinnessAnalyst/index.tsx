"use client";

import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";
import { MOCK_BUSINESSANALYTICS } from "@/mock";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function BusinnessAnalyst() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Total de "slides": 2 testimoniais + 1 formulário = 3
  const totalSlides = MOCK_BUSINESSANALYTICS.length + 1;
  const isFormulario = currentIndex === MOCK_BUSINESSANALYTICS.length; // índice 2 = formulário
  const currentTestimonial = !isFormulario
    ? MOCK_BUSINESSANALYTICS[currentIndex]
    : null;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  return (
    <GridContainer rows={2} cols={12} textMiddle={false}>
      <GridItem rowStart={1} colSpan={3}>
        <h3 className="text-[14.815vh] leading-[95%]">Businness Analyst</h3>
      </GridItem>

      {/* 🖼️ OPÇÃO 1: Next.js Image com fill (tente primeiro) */}
      {/* <GridItem
        rowStart={1}
        rowEnd={3}
        colStart={7}
        colEnd={12}
        colSpan={6}
        className="relative overflow-hidden"
      >
        <div className="relative h-full w-full">
          <Image
            alt="Business Analytics"
            src="/assets/images/businessAnalytics.png"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      </GridItem> */}

      {/* 🖼️ OPÇÃO 2: Se a Opção 1 não funcionar, descomente esta e comente a de cima */}
      {/* 
      <GridItem
        rowStart={1}
        rowEnd={3}
        colStart={7}
        colEnd={12}
        colSpan={6}
        className="relative overflow-hidden"
      >
        <Image
          alt="Business Analytics"
          src="/assets/images/businessAnalytics.png"
          width={800}
          height={600}
          className="h-full w-full object-cover"
          priority
        />
      </GridItem> */}

      {/* 🖼️ OPÇÃO 3: Fallback com img nativa (descomente se as outras não funcionarem) */}

      <GridItem
        rowStart={1}
        rowEnd={3}
        colStart={8}
        colEnd={12}
        colSpan={6}
        className="relative overflow-hidden"
      >
        <img
          alt="Business Analytics"
          src="/assets/images/businessAnalytics.png"
          className="h-full w-full object-cover"
        />
      </GridItem>

      <GridItem
        rowStart={2}
        colStart={isFormulario ? 1 : 3}
        colSpan={4}
        className="flex h-full items-center relative"
      >
        <AnimatePresence initial={false}>
          {!isFormulario ? (
            // 📝 TESTIMONIAIS (índices 0 e 1)
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, position: "absolute" }}
              animate={{ opacity: 1, position: "relative" }}
              exit={{ opacity: 0, position: "absolute" }}
              transition={{ duration: 1.0, ease: "easeInOut" }}
              className="flex flex-col gap-10"
            >
              <p className="text-[1.667vh] mb-14">
                {currentTestimonial ? currentTestimonial.text : ""}
              </p>
            </motion.div>
          ) : (
            // 📋 FORMULÁRIO (índice 2)
            <motion.div
              key="formulario"
              initial={{ opacity: 0, position: "absolute" }}
              animate={{ opacity: 1, position: "relative" }}
              exit={{ opacity: 0, position: "absolute" }}
              transition={{ duration: 1.0, ease: "easeInOut" }}
              className="flex flex-col gap-6 w-full"
            >
              {/* Nome Completo */}
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="Digite seu nome completo"
                  className="bg-transparent border-b border-gray-400 px-0 py-2 text-[1.667vh] text-white placeholder-gray-400 focus:outline-none focus:border-white"
                />
              </div>

              {/* E-mail */}
              <div className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="bg-transparent border-b border-gray-400 px-0 py-2 text-[1.667vh] text-white placeholder-gray-400 focus:outline-none focus:border-white"
                />
              </div>

              {/* Telefone */}
              <div className="flex flex-col gap-2">
                <input
                  type="tel"
                  placeholder="+55 (11) 99999-9999"
                  className="bg-transparent border-b border-gray-400 px-0 py-2 text-[1.667vh] text-white placeholder-gray-400 focus:outline-none focus:border-white"
                />
              </div>

              {/* Upload Currículo */}
              <div className="flex flex-col gap-2">
                <div className="relative">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="border-b border-gray-400 py-2 text-[1.667vh] text-gray-400 hover:text-white hover:border-white transition-colors cursor-pointer">
                    Clique para selecionar arquivo
                  </div>
                </div>
              </div>

              {/* Botão */}
              <div className="flex mb-10">
                <button className="w-[7.037vh] h-[4.444vh] text-[#c6c4c4] text-[1.481vh] font-medium">
                  Enviar
                </button>
                <div className="flex items-center justify-center">
                  <ArrowRight color="#C6C4C4" size={16} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GridItem>

      <GridItem
        rowStart={2}
        colSpan={1}
        colStart={7}
        className="flex h-full items-end mb-14"
      >
        <div className="flex items-center gap-8">
          <button onClick={handlePrevious} aria-label="Anterior">
            <Image
              className="cursor-pointer"
              src="/assets/icons/arrow-left.svg"
              alt="icone de seta direcionada pra esquerda"
              height={32}
              width={32}
            />
          </button>
          <button onClick={handleNext} aria-label="Próximo">
            <Image
              className="cursor-pointer"
              src="/assets/icons/arrow-right.svg"
              alt="icone de seta direcionada pra direita"
              height={32}
              width={32}
            />
          </button>
        </div>
      </GridItem>
    </GridContainer>
  );
}
