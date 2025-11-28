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
          rowEnd={2}
          className="h-[42.2vh] md:h-[42vh] lg:h-[42vh] xl:h-[42.8vh] 2xl:h-[45.8vh] bottom-8 lg:bottom-8 2xl:bottom-11 relative flex flex-col justify-evenly md:mb-4 lg:gap-0 2xl:mb-0 items-center"
        >
          <Marquee pauseOnHover speed={40}>
            <Image
              src="/assets/logos/Logos-02.svg"
              alt="Clientes"
              fill
              className="h-22 w-auto object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </Marquee>
          <Marquee direction="right" speed={40}>
            <Image
              src="/assets/logos/Logos-02.svg"
              alt="Clientes"
              fill
              className="h-24 w-auto object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </Marquee>
          <Marquee speed={50}>
            <Image
              src="/assets/logos/Logos-02.svg"
              alt="Clientes"
              fill
              className="relative min-h-22 w-auto object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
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
