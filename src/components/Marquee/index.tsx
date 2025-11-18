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
      <div className="absolute left-0 top-0 bottom-0 w-20 lg:w-400 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 lg:w-400 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />

      <div className="flex flex-col gap-16 w-full mb-10">
        <Marquee speed={speed} gradient={false}>
          {images.map((image, index) => (
            <div className="mx-8 w-[clamp(100px,15vw,150px)] aspect-[15/4] relative">
              {" "}
              {/* 150:40 = 15:4 */}
              <Image
                src={image}
                alt={`Client ${index + 1}`}
                fill
                className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </Marquee>

        <Marquee speed={speed} gradient={false} direction="right">
          {images.map((image, index) => (
            <div className="mx-8 w-[clamp(100px,15vw,150px)] aspect-[15/4] relative">
              {" "}
              {/* 150:40 = 15:4 */}
              <Image
                src={image}
                alt={`Client ${index + 2}`}
                fill
                className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </Marquee>

        <Marquee speed={speed} gradient={false}>
          {images.map((image, index) => (
            <div className="mx-8 w-[clamp(100px,15vw,150px)] aspect-[15/4] relative">
              {" "}
              {/* 150:40 = 15:4 */}
              <Image
                src={image}
                alt={`Client ${index + 3}`}
                fill
                className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
