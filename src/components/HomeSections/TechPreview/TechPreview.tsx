"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
import Image from "next/image";
import Marquee from "react-fast-marquee";

type TechPreviewProps = {
  uid: string;
  title: string;
  logos: { src: string; alt: string }[];
};

export default function HomeTechPreview({ uid, title, logos }: TechPreviewProps) {
  return (
    <section id={uid} className="relative w-full h-dvh flex items-center">
      <GridContainer cols={6} rows={2} textMiddle={false}>
        {/* título */}
        <h2 className="col-span-6 text-[clamp(3.75rem,7vw,10rem)] leading-lg-text text-[#737373] flex items-end">
          {title}
        </h2>
        <GridItem
          colStart={1}
          colEnd={7}
          rowStart={2}
          rowEnd={3}
          className="relative flex flex-col gap-3 justify-center md:gap-12 md:mb-4 lg:gap-10 xl:gap-7 xl:justify-center 2xl:mb-0 2xl:justify-center 2xl:gap-[7vh] h-full items-center"
        >
          <Marquee pauseOnHover speed={40}>
            <img
              src="/assets/logos/Logos-02.svg"
              alt="Clientes"
              className="h-16 w-auto object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </Marquee>
          <Marquee direction="right" pauseOnHover speed={40}>
            <img
              src="/assets/logos/Logos-02.svg"
              alt="Clientes"
              className="h-16 w-auto object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </Marquee>
          <Marquee pauseOnHover speed={50}>
            <img
              src="/assets/logos/Logos-02.svg"
              alt="Clientes"
              className="h-16 w-auto object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </Marquee>
          {/* Sombras laterais com CSS */}
          <div className="absolute inset-y-0 left-0 w-32 lg:w-100 bg-linear-to-r from-black to-transparent z-30 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 lg:w-100 bg-linear-to-l from-black to-transparent z-30 pointer-events-none" />
        </GridItem>
      </GridContainer>
    </section>
  );
}
