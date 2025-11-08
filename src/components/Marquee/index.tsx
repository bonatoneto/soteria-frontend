"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";

type MarqueeImagesProps = {
  images: string[];
  speed?: number;
};

export default function MarqueeImages({
  images,
  speed = 50,
}: MarqueeImagesProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Blur nas laterais */}
      <div className="absolute left-0 top-0 bottom-0 w-400 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-400 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />

      <div className="flex flex-col gap-14 w-full">
        <Marquee speed={speed} gradient={false}>
          {images.map((image, index) => (
            <div
              key={`marquee-1-${index}`}
              className="mx-8 relative h-24 w-48 grayscale hover:grayscale-0 transition-all duration-300"
            >
              <Image
                src={image}
                alt={`Client ${index + 1}`}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </Marquee>

        <Marquee speed={speed} gradient={false} direction="right">
          {images.map((image, index) => (
            <div
              key={`marquee-2-${index}`}
              className="mx-8 relative h-24 w-48 grayscale hover:grayscale-0 transition-all duration-300"
            >
              <Image
                src={image}
                alt={`Client ${index + 1}`}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </Marquee>

        <Marquee speed={speed} gradient={false}>
          {images.map((image, index) => (
            <div
              key={`marquee-3-${index}`}
              className="mx-8 relative h-24 w-48 grayscale hover:grayscale-0 transition-all duration-300"
            >
              <Image
                src={image}
                alt={`Client ${index + 1}`}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
