/* eslint-disable @next/next/no-img-element */
"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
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
        <h2 className="col-span-6 text-[3.75rem] w-full leading-[100%] md:text-lg-title md:leading-lg-title text-[#737373] flex items-end">
          {title}
        </h2>
        <GridItem
          colStart={1}
          colEnd={7}
          rowStart={2}
          rowEnd={3}
          className="relative flex flex-col mb-4 justify-evenly py-[4vh] h-full items-center pointer-events-none"
        >
          <Marquee speed={40} className="flex w-screen" play={true} loop={0}>
            {duplicatedLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center mx-[clamp(3rem,5vw,8rem)]"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-w-[70%] max-h-[70%] md:max-w-[85%] md:max-h-[85%] 3xl:w-full 3xl:h-full"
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
                className="flex items-center justify-center mx-[clamp(1rem,2.5vw,6rem)]"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-w-[70%] max-h-[70%] md:max-w-[85%] md:max-h-[85%] 3xl:w-full 3xl:h-full"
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
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-w-[70%] max-h-[70%] md:max-w-[85%] md:max-h-[85%] 3xl:w-full 3xl:h-full"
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
