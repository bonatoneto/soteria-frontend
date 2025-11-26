"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
import { MOCK_TESTIMONIALS } from "@/mock";
import { AnimatePresence, cubicBezier, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1); // 1 = next (right), -1 = previous (left)
  const currentTestimonial = MOCK_TESTIMONIALS[currentIndex];

  const handleNext = () => {
    setDirection(-1); // Moving forward (left animation)
    setCurrentIndex((prev) => {
      const newIndex = (prev + 1) % MOCK_TESTIMONIALS.length;
      return newIndex;
    });
  };

  const handlePrevious = () => {
    setDirection(1); // Moving backward (right animation)
    setCurrentIndex((prev) => {
      const newIndex = prev === 0 ? MOCK_TESTIMONIALS.length - 1 : prev - 1;
      return newIndex;
    });
  };

  const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

  const slide = {
    initial: (direction: 1 | -1) => ({
      opacity: 0,
      x: direction > 0 ? "20%" : "-20%",
    }),
    animate: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: easeExpo },
    },
    exit: (direction: 1 | -1) => ({
      opacity: 0,
      x: direction > 0 ? "-20%" : "20%",
      transition: { duration: 0.4, ease: easeExpo },
    }),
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
              xl:col-start-3 xl:col-span-4 top-0"
          >
            <div className="lg:bg-black/40 lg:rounded-lg backdrop-blur-sm w-full h-full flex items-center">
              <div className="h-full flex max-h-52 w-full">
                <AnimatePresence custom={direction} mode="wait">
                  <motion.div
                    key={currentIndex}
                    custom={direction}
                    variants={slide}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="flex flex-col gap-6 w-full"
                  >
                    <p
                      className="text-rp-text leading-rp-text text-[#737373] drop-shadow-lg"
                      dangerouslySetInnerHTML={{
                        __html: currentTestimonial.text,
                      }}
                    ></p>
                    <h4 className="text-rp-text leading-rp-text text-[#737373] drop-shadow-lg">
                      {currentTestimonial.author}, {currentTestimonial.role}
                    </h4>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </GridItem>

          <GridItem
            className="row-start-2 col-span-12 col-start-10 flex h-full items-end mb-10 relative z-40
    lg:col-start-7 lg:col-span-1"
          >
            <div className="flex items-center gap-3 rounded-lg p-2 sm:p-3 mb-4">
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                aria-label="Depoimento anterior"
                className={`transition-colors ${
                  currentIndex === 0
                    ? "text-basic-gray-01"
                    : "text-basic-gray-02 hover:text-basic-off-white"
                }`}
              >
                <ArrowLeft className="w-8 h-8" strokeWidth={1} />
              </button>
              <button
                onClick={handleNext}
                disabled={currentIndex === MOCK_TESTIMONIALS.length - 1}
                aria-label="Próximo depoimento"
                className={`transition-colors ${
                  currentIndex === MOCK_TESTIMONIALS.length - 1
                    ? "text-basic-gray-01"
                    : "text-basic-gray-02 hover:text-basic-off-white"
                }`}
              >
                <ArrowRight className="w-8 h-8" strokeWidth={1} />
              </button>
            </div>
          </GridItem>
        </GridContainer>
      </div>
    </div>
  );
}
