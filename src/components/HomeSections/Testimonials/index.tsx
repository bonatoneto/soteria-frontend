"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
import { MOCK_TESTIMONIALS } from "@/mock";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentTestimonial = MOCK_TESTIMONIALS[currentIndex];

  const handleNext = () => {
    console.log("NEXT clicked - antes:", currentIndex);
    setCurrentIndex((prev) => {
      const newIndex = (prev + 1) % MOCK_TESTIMONIALS.length;
      console.log("NEXT clicked - depois:", newIndex);
      return newIndex;
    });
  };

  const handlePrevious = () => {
    console.log("PREV clicked - antes:", currentIndex);
    setCurrentIndex((prev) => {
      const newIndex = prev === 0 ? MOCK_TESTIMONIALS.length - 1 : prev - 1;
      console.log("PREV clicked - depois:", newIndex);
      return newIndex;
    });
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* 🎬 VÍDEO BACKGROUND RESPONSIVO */}
      {/* <video
        src="/assets/video-testimonials.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
      /> */}

      {/* 🎭 OVERLAY MAIS SUAVE - APENAS EM MOBILE */}
      <div className="absolute inset-0 bg-black/20 z-10 lg:hidden" />

      {/* 📱 CONTEÚDO SOBRE O VÍDEO */}
      <div className="relative z-20 h-full">
        <GridContainer rows={2} cols={12} textMiddle={false}>
          <GridItem rowStart={1} colSpan={3}>
            <h3 className="text-[clamp(3.75rem,8vw,10rem)] leading-[clamp(3.75rem,8vw,9rem)] text-white">
              Depoimentos
            </h3>
          </GridItem>

          {/* 🖥️ VÍDEO ESPECÍFICO DESKTOP (por cima do background) */}
          <GridItem
            rowStart={1}
            rowEnd={3}
            colStart={7}
            colEnd={12}
            colSpan={6}
            className="hidden lg:block w-[111.185vh] relative z-30"
          >
            <video
              src="/assets/video-testimonials.mp4"
              className="relative object-cover h-full opacity-100 -right-[31.25rem]"
              autoPlay
              loop
              muted
              playsInline
            />
          </GridItem>

          <GridItem
            className="flex h-full items-center relative
              mb-1 col-start-1 row-start-2 col-span-8 
              md:col-start-1
              lg:col-start-2 lg:col-span-8
              xl:col-start-4 xl:col-span-4"
          >
            <div className="lg:bg-black/40 lg:p-6 lg:rounded-lg backdrop-blur-sm">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="flex flex-col gap-10 mb-14"
                >
                  <p className="text-[clamp(0.75rem,1vw,1.125rem)] text-white drop-shadow-lg">
                    {currentTestimonial.text}
                  </p>
                  <h4 className="text-[clamp(0.75rem,1vw,1.125rem)] text-white drop-shadow-lg">
                    {currentTestimonial.author}, {currentTestimonial.role}
                  </h4>
                </motion.div>
              </AnimatePresence>
            </div>
          </GridItem>

          <GridItem
            className="row-start-2 col-span-12 col-start-10 flex h-full items-end mb-14 relative z-40
    lg:col-start-7 lg:col-span-1" // ✅ No desktop volta para col 7
          >
            <div className="flex items-center gap-4 sm:gap-6 lg:gap-8 bg-black/40 rounded-lg backdrop-blur-sm p-2 sm:p-3">
              <button
                onClick={handlePrevious}
                aria-label="Depoimento anterior"
                className="relative z-50"
              >
                <Image
                  className="cursor-pointer filter brightness-0 invert drop-shadow-lg 
      w-10 h-10
      sm:w-10 sm:h-10
      lg:w-10 lg:h-10
      xl:w-10 xl:h-10
      2xl:w-10 2xl:h-10"
                  src="/assets/icons/arrow-left.svg"
                  alt="icone de seta direcionada pra esquerda destinada a voltar depoimentos"
                  height={64}
                  width={64}
                />
              </button>
              <button
                onClick={handleNext}
                aria-label="Próximo depoimento"
                className="relative z-50"
              >
                <Image
                  className="cursor-pointer filter brightness-0 invert drop-shadow-lg 
      w-10 h-10 
      sm:w-10 sm:h-10 
      lg:w-10 lg:h-10 
      xl:w-10 xl:h-10
      2xl:w-10 2xl:h-10"
                  src="/assets/icons/arrow-right.svg"
                  alt="icone de seta direcionada pra direita destinada a avançar depoimentos"
                  height={64}
                  width={64}
                />
              </button>
            </div>
          </GridItem>
        </GridContainer>
      </div>
    </div>
  );
}
