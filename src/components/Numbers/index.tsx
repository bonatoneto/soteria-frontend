"use client";

import Image from "next/image";
import { useState } from "react";
import GridContainer, { GridItem } from "@/components/GridContainer";
import AnimatedNumber from "./AnimatedNumber";

type NumberItem = {
  number: string;
  description: string;
  colSpan: number;
  rowStart: number;
  colStart: number;
  colEnd?: number;
  marginLeft?: string;
};

type NumbersProps = {
  titleContent: {
    title: string;
    colSpan: number;
    rowStart: number;
    colStart: number;
  };
  numbers?: NumberItem[];
  coverImage?: {
    src: string;
    alt: string;
    colSpan: number;
    rowStart: number;
    colStart: number;
  };
  variant: "primary" | "secondary";
  titleGray?: boolean;
};

export default function Numbers({
  titleContent,
  numbers = [],
  coverImage,
  titleGray,
}: NumbersProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % numbers.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + numbers.length) % numbers.length);
  };

  return (
    <GridContainer cols={10} rows={2} textMiddle={false}>
      {/* Título - sempre na mesma posição */}
      <GridItem
        colSpan={titleContent.colSpan}
        rowStart={titleContent.rowStart}
        colStart={titleContent.colStart}
      >
        <h3
          className={`z-[9999px] text-[ABC Diatype] text-[clamp(2.5rem,8vw,10rem)] leading-[clamp(2.5rem,6.9vw,9rem)] lg:whitespace-nowrap ${
            titleGray ? "text-[#737373]" : ""
          }`}
        >
          {titleContent.title}
        </h3>
      </GridItem>

      {/* Desktop - Grid original */}
      <div className="hidden lg:contents">
        {numbers.map((item, index) => (
          <GridItem
            key={index}
            rowStart={item.rowStart}
            colSpan={item.colSpan}
            colStart={item.colStart}
            className="flex items-center h-full"
          >
            <div className="flex flex-col items-center gap-4">
              <AnimatedNumber
                value={item.number}
                className={`text-[clamp(3.75rem,7vw,10rem)] leading-[clamp(3.75rem,7vw,10rem)] ${
                  titleGray ? "text-[#737373]" : ""
                }`}
                delay={index * 1000}
              />
              <p
                className={`text-sm-text leading-sm-text h-24 ${
                  item.marginLeft
                }  ${titleGray ? "text-[#737373]" : ""}`}
              >
                {item.description}
              </p>
            </div>
          </GridItem>
        ))}
      </div>

      {/* Mobile/Tablet - Carousel na row 2 */}
      {numbers.length > 0 && (
        <GridItem
          colSpan={10}
          rowStart={2}
          colStart={1}
          className="lg:hidden flex items-center justify-center relative px-4"
        >
          <div className="flex flex-col items-center gap-6 w-full max-w-md">
            {/* Número animado */}
            <AnimatedNumber
              value={numbers[currentIndex].number}
              className={`text-[clamp(3.5rem,15vw,6rem)] leading-[clamp(3.5rem,15vw,6rem)] ${
                titleGray ? "text-[#737373]" : ""
              }`}
              delay={0}
            />

            {/* Descrição */}
            <p
              className={`text-base sm:text-lg leading-relaxed text-center px-4 min-h-[50px] ${
                titleGray ? "text-[#737373]" : ""
              }`}
            >
              {numbers[currentIndex].description}
            </p>

            {/* Navegação */}
            <div className="flex items-center gap-4 mb-14">
              <button
                onClick={prevSlide}
                className={`p-3 rounded-full border ${
                  titleGray
                    ? "border-[#737373] text-[#737373] hover:bg-[#737373] hover:text-white"
                    : "border-current hover:bg-current hover:text-white"
                } transition-colors`}
                aria-label="Anterior"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 16L6 10L12 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Indicadores */}
              <div className="flex gap-2">
                {numbers.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? titleGray
                          ? "bg-[#737373] w-8"
                          : "bg-current w-8"
                        : titleGray
                        ? "bg-[#737373]/30"
                        : "bg-current/30"
                    }`}
                    aria-label={`Ir para item ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className={`p-3 rounded-full border ${
                  titleGray
                    ? "border-[#737373] text-[#737373] hover:bg-[#737373] hover:text-white"
                    : "border-current hover:bg-current hover:text-white"
                } transition-colors`}
                aria-label="Próximo"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 4L14 10L8 16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </GridItem>
      )}

      {/* Imagem */}
      {coverImage && (
        <GridItem
          rowStart={coverImage.rowStart}
          colStart={coverImage.colStart}
          colEnd={coverImage.colStart + coverImage.colSpan}
          className="flex h-full object-center object-cover"
        >
          <Image
            width={648}
            height={985}
            src={coverImage.src}
            alt={coverImage.alt}
            className="object-cover h-full w-full"
          />
        </GridItem>
      )}
    </GridContainer>
  );
}
