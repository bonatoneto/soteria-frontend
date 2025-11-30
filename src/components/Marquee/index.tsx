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
    <div className="px-12 lg:px-64 relative w-full h-full flex items-center justify-center">
      {" "}
      {/* 👈 px-96 em vez de mx-96 */}
      {/* Blur nas laterais */}
      <div className="absolute left-12 lg:left-64 top-0 bottom-0 w-10 lg:w-64 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute right-12 lg:right-64 top-0 bottom-0 w-10 lg:w-64 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
      <div className="flex flex-col gap-16 w-full mb-10">
        <Marquee speed={speed} gradient={false}>
          {images.map((image, index) => (
            <div
              key={index}
              className="relative"
              style={{
                marginLeft: 'clamp(1rem, 2vw, 2rem)',
                marginRight: 'clamp(1rem, 2vw, 2rem)',
                width: 'clamp(80px, 12vw, 150px)',
                aspectRatio: '15/4'
              }}
            >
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
            <div
              key={index}
              className="relative"
              style={{
                marginLeft: 'clamp(1rem, 2vw, 2rem)',
                marginRight: 'clamp(1rem, 2vw, 2rem)',
                width: 'clamp(80px, 12vw, 150px)',
                aspectRatio: '15/4'
              }}
            >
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
            <div
              key={index}
              className="relative"
              style={{
                marginLeft: 'clamp(1rem, 2vw, 2rem)',
                marginRight: 'clamp(1rem, 2vw, 2rem)',
                width: 'clamp(80px, 12vw, 150px)',
                aspectRatio: '15/4'
              }}
            >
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
