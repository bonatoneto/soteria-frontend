"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
import { MOCK_TESTIMONIALS } from "@/mock";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1); // 1 = next (right), -1 = previous (left)
  const currentTestimonial = MOCK_TESTIMONIALS[currentIndex];

  const handleNext = () => {
    setDirection(1); // Moving forward (left animation)
    setCurrentIndex((prev) => {
      const newIndex = (prev + 1) % MOCK_TESTIMONIALS.length;
      return newIndex;
    });
  };

  const handlePrevious = () => {
    setDirection(-1); // Moving backward (right animation)
    setCurrentIndex((prev) => {
      const newIndex = prev === 0 ? MOCK_TESTIMONIALS.length - 1 : prev - 1;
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
            <h3 className="text-lg-title leading-lg-title text-[#737373] relative lg:right-3.5">
              Depoimentos
            </h3>
          </GridItem>

          {/* 🖥️ VÍDEO ESPECÍFICO DESKTOP (por cima do background) */}
          <GridItem
            rowStart={1}
            rowEnd={3}
            colStart={8}
            colEnd={13}
            className="hidden lg:flex relative z-30 h-full -mr-4 md:-mr-12"
          >
            <video
              src="/assets/video-testimonials.mp4"
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            />
          </GridItem>

          <GridItem
            className="flex h-full items-center relative
              col-start-1 row-start-2 col-span-8
              md:col-start-1
              lg:col-start-2 lg:col-span-6
              xl:col-start-3 xl:col-span-4 mb-6"
          >
            <div className="lg:bg-black/40 lg:rounded-lg backdrop-blur-sm overflow-hidden relative">
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={{
                    enter: (direction: number) => ({
                      x: direction > 0 ? "-100%" : "100%",
                      opacity: 0,
                    }),
                    center: {
                      x: 0,
                      opacity: 1,
                    },
                    exit: (direction: number) => ({
                      x: direction > 0 ? "100%" : "-100%",
                      opacity: 0,
                    }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="flex flex-col gap-6"
                >
                  <p className="text-rp-text leading-rp-text text-[#737373] drop-shadow-lg" dangerouslySetInnerHTML={{ __html: currentTestimonial.text}}>
                  </p>
                  <h4 className="text-rp-text leading-rp-text text-[#737373] drop-shadow-lg">
                    {currentTestimonial.author}, {currentTestimonial.role}
                  </h4>
                </motion.div>
              </AnimatePresence>
            </div>
          </GridItem>

          <GridItem
            className="row-start-2 col-span-12 col-start-10 flex h-full items-end mb-10 relative z-40
    lg:col-start-7 lg:col-span-1" // ✅ No desktop volta para col 7
          >
            <div className="flex items-center gap-4 rounded-lg p-2 sm:p-3 mb-4">
              <button
                onClick={handlePrevious}
                aria-label="Depoimento anterior"
                className="relative z-50"
              >
                <Image
                  className="text-basic-off-white cursor-pointer w-8 h-8 sm:w-7 sm:h-7 lg:w-7 lg:h-7 xl:w-7 xl:h-7 2xl:w-7 2xl:h-7"
                  src="/assets/icons/LeftArrow.svg"
                  alt="icone de seta direcionada pra esquerda destinada a voltar depoimentos"
                  height={80}
                  width={80}
                />
              </button>
              <button
                onClick={handleNext}
                aria-label="Próximo depoimento"
                className="relative z-50"
              >
                <Image
                  className="text-[#737373] cursor-pointer w-7 h-7 sm:w-7 sm:h-7 lg:w-7 lg:h-7 xl:w-7 xl:h-7 2xl:w-7 2xl:h-7"
                  src="/assets/icons/ArrowRight.svg"
                  alt="icone de seta direcionada pra direita destinada a avançar depoimentos"
                  height={80}
                  width={80}
                />
              </button>
            </div>
          </GridItem>
        </GridContainer>
      </div>
    </div>
  );
}
