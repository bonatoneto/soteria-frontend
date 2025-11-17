"use client";

import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";
import { MOCK_TESTIMONIALS } from "@/mock";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentTestimonial = MOCK_TESTIMONIALS[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % MOCK_TESTIMONIALS.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? MOCK_TESTIMONIALS.length - 1 : prev - 1
    );
  };

  return (
    <GridContainer rows={2} cols={12} textMiddle={false}>
      <GridItem rowStart={1} colSpan={3}>
        <h3 className="text-[20.833vh] leading-40">Depoimentos</h3>
      </GridItem>
      <GridItem
        rowStart={1}
        rowEnd={3}
        colStart={7}
        colEnd={12}
        colSpan={6}
        className="w-[111.185vh]"
      >
        <video
          src="/assets/video-testimonials.mp4"
          className="relative object-cover h-full opacity-100 -right-54"
          autoPlay
          loop
          muted
        />
      </GridItem>
      <GridItem
        rowStart={2}
        colStart={3}
        colSpan={4}
        className="flex h-full items-center relative"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, position: "absolute" }}
            animate={{ opacity: 1, position: "relative" }}
            exit={{ opacity: 0, position: "absolute" }}
            transition={{ duration: 1.0, ease: "easeInOut" }}
            className="flex flex-col gap-10"
          >
            <p>{currentTestimonial.text}</p>
            <h4>
              {currentTestimonial.author}, {currentTestimonial.role}
            </h4>
          </motion.div>
        </AnimatePresence>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={1}
        colStart={7}
        className="flex h-full items-end mb-14"
      >
        <div className="flex items-center gap-8">
          <button onClick={handlePrevious} aria-label="Depoimento anterior">
            <Image
              className="cursor-pointer"
              src="/assets/icons/arrow-left.svg"
              alt="icone de seta direcionada pra esquerda destinada a voltar depoimentos"
              height={32}
              width={32}
            />
          </button>
          <button onClick={handleNext} aria-label="Próximo depoimento">
            <Image
              className="cursor-pointer"
              src="/assets/icons/arrow-right.svg"
              alt="icone de seta direcionada pra direita destinada a avançar depoimentos"
              height={32}
              width={32}
            />
          </button>
        </div>
      </GridItem>
    </GridContainer>
  );
}
