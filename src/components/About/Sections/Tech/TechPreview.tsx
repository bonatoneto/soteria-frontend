"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
import Image from "next/image";
import Marquee from "react-fast-marquee";

export default function TechPreview({
  uid,
  title,
}: {
  uid: string;
  title: string;
}) {
  const logos = [
    { src: "/assets/logos/clickup-logo.webp", alt: "ClickUp" },
    { src: "/assets/logos/copado-logo.png", alt: "Copado" },
    { src: "/assets/logos/google-logo.png", alt: "Google" },
    { src: "/assets/logos/microsoft-logo.png", alt: "Microsoft" },
    { src: "/assets/logos/salesforce-logo.png", alt: "Salesforce" },
  ];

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
          className="relative flex flex-col gap-4 lg:gap-8 mb-2 justify-center h-full items-center"
        >
          <Marquee pauseOnHover speed={40}>
            {logos.map((logo, index) => (
              <div
                key={index}
                className="mx-20 h-20 w-[20vh] flex items-center justify-between"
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
          <Marquee direction="right" pauseOnHover speed={40}>
            {logos.map((logo, index) => (
              <div
                key={index}
                className="mx-20 h-20 w-[20vh] flex items-center justify-center"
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
          <Marquee pauseOnHover speed={40}>
            {logos.map((logo, index) => (
              <div
                key={index}
                className="mx-20 h-20 w-[20vh] flex items-center justify-center"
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
          {/* Sombras laterais com CSS */}
          <div className="mt-6 absolute inset-y-0 left-0 w-32 lg:w-100 bg-linear-to-r from-black to-transparent z-30 pointer-events-none" />
          <div className="mt-6 absolute inset-y-0 right-0 w-32 lg:w-100 bg-linear-to-l from-black to-transparent z-30 pointer-events-none" />
        </GridItem>
      </GridContainer>
    </section>
  );
}
