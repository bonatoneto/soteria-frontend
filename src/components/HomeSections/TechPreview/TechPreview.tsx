"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
import Image from "next/image";
import Marquee from "react-fast-marquee";

type TechPreviewProps = {
  uid: string;
  title: string;
  logos: { src: string; alt: string }[];
};

export default function HomeTechPreview({
  uid,
  title,
  logos,
}: TechPreviewProps) {
  // Duplica os logos para garantir espaçamento consistente no loop
  const duplicatedLogos = [...logos, ...logos];
  // Inverte a ordem para o terceiro marquee (evita repetição de logos alinhados)
  const reversedLogos = [...duplicatedLogos].reverse();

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
          className="relative flex flex-col  mb-4 gap-[5.598vh] justify-center lg:justify-between py-[4vh] lg:py-[8vh] h-full items-center"
        >
          <Marquee speed={40} className="flex w-screen" play={true} loop={0}>
            {duplicatedLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center mx-[clamp(3rem,5vw,8rem)]"
                style={{
                  width: "clamp(8rem, 14vw, 18rem)",
                  height: "clamp(4rem, 6vh, 8rem)",
                }}
              >
                <Image
                  width={0}
                  height={0}
                  sizes="100vw"
                  src={logo.src}
                  alt={logo.alt}
                  className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300 w-full h-full"
                />
              </div>
            ))}
          </Marquee>
          <Marquee
            direction="right"
            speed={40}
            className="flex w-screen"
            play={true}
            loop={0}
          >
            {duplicatedLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center mx-[clamp(3rem,5vw,8rem)]"
                style={{
                  width: "clamp(8rem, 14vw, 18rem)",
                  height: "clamp(4rem, 6vh, 8rem)",
                }}
              >
                <Image
                  width={0}
                  height={0}
                  sizes="100vw"
                  src={logo.src}
                  alt={logo.alt}
                  className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300 w-full h-full"
                />
              </div>
            ))}
          </Marquee>
          <Marquee
            direction="left"
            speed={40}
            className="flex w-screen"
            play={true}
            loop={0}
          >
            {reversedLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center mx-[clamp(3rem,5vw,8rem)]"
                style={{
                  width: "clamp(8rem, 14vw, 18rem)",
                  height: "clamp(4rem, 6vh, 8rem)",
                }}
              >
                <Image
                  width={0}
                  height={0}
                  sizes="100vw"
                  src={logo.src}
                  alt={logo.alt}
                  className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300 w-full h-full"
                />
              </div>
            ))}
          </Marquee>
          <div className="mt-6 absolute inset-y-0 left-0 w-40 lg:w-240 bg-linear-to-r from-black to-transparent z-30 pointer-events-none" />
          <div className="mt-6 absolute inset-y-0 right-0 w-40 lg:w-240 bg-linear-to-l from-black to-transparent z-30 pointer-events-none" />
        </GridItem>
      </GridContainer>
    </section>
  );
}
