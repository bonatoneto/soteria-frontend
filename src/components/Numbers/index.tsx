"use client";

import Image from "next/image";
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
  isActive?: boolean;
};

export default function Numbers({
  titleContent,
  numbers = [],
  coverImage,
  titleGray,
  isActive = false,
}: NumbersProps) {
  return (
    <GridContainer cols={10} rows={2} textMiddle={false}>
      {/* Título - sempre na mesma posição */}
      <GridItem
        colSpan={titleContent.colSpan}
        rowStart={titleContent.rowStart}
        colStart={titleContent.colStart}
      >
        <h3
          className={`z-[9999px] text-lg-title leading-[95%] lg:whitespace-nowrap lg:right-3 relative ${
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
            className="flex items-center h-full mb-6 relative right-10 3xl:right-0"
          >
            <div className="flex flex-col items-center gap-1">
              <AnimatedNumber
                value={item.number}
                className={`text-lg-title leading-[95%] ${
                  titleGray ? "text-[#737373]" : ""
                }`}
                delay={index * 200}
                isActive={isActive}
              />
              <p
                className={`w-47 text-rp-text leading-rp-text h-24 ml-10 3xl:ml-0 3xl:w-76 ${
                  item.marginLeft
                }  ${titleGray ? "text-[#737373]" : ""}`}
              >
                {item.description}
              </p>
            </div>
          </GridItem>
        ))}
      </div>

      {/* Mobile/Tablet - Grid 2x2 */}
      {numbers.length > 0 && (
        <GridItem
          colSpan={10}
          rowStart={2}
          colStart={1}
          className="lg:hidden flex mb-2 items-center h-full justify-center px-6"
        >
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 w-full max-w-2xl ">
            {numbers.map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-4">
                <AnimatedNumber
                  value={item.number}
                  className={`text-[3.5rem] md:text-[clamp(2.5rem,8vw,4rem)] md:leading-[clamp(2.5rem,8vw,4rem)] ${
                    titleGray ? "text-[#737373]" : ""
                  }`}
                  delay={index * 200}
                  isActive={isActive}
                />
                <p
                  className={`text-rp-text leading-rp-text md:text-[0.938vw] text-center ${
                    titleGray ? "text-[#737373]" : ""
                  }`}
                >
                  {item.description}
                </p>
              </div>
            ))}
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
