"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";

type TriangleStepProps = {
  src?: string;
  index?: number;
  currentIndex?: number;
  nextIndex?: number;
};

export default function TriangleStep({ src, index = 0, currentIndex = 0, nextIndex = 0 }: TriangleStepProps) {
  const imageRef = useRef<HTMLDivElement>(null);

  // Calcula o scale baseado no nextIndex ou currentIndex
  // Usa nextIndex se for diferente de currentIndex (durante transição)
  const baseScale = 0.5;
  const scaleIncrement = 0.1;
  const activeIndex = nextIndex !== currentIndex ? nextIndex : currentIndex;
  const calculatedScale = Math.min(1, baseScale + (activeIndex * scaleIncrement));

  useEffect(() => {
    if (!imageRef.current) return;

    gsap.to(imageRef.current, {
      scale: calculatedScale,
      duration: 0.8,
      ease: "expo.out",
    });
  }, [calculatedScale]);

  // Se não houver src, retorna apenas um div vazio (tela limpa)
  if (!src) {
    return <div className="absolute inset-0 top-1 md:top-3 flex items-center justify-center overflow-hidden" />;
  }

  return (
    <div className="absolute inset-0 top-1 md:top-3 flex items-center justify-center overflow-hidden">
      <div
        ref={imageRef}
        className="relative h-[85vh] max-w-full"
        style={{ 
          opacity: 1, 
          willChange: "transform", 
          transformOrigin: "center center", 
          WebkitBackfaceVisibility: "hidden", 
          backfaceVisibility: "hidden", 
          transformStyle: "preserve-3d" 
        }}
      >
        <Image
          src={src}
          alt="triangle"
          width={0}
          height={0}
          sizes="100vw"
          className="object-contain md:object-cover w-full h-full"
          style={{ 
            WebkitBackfaceVisibility: "hidden", 
            backfaceVisibility: "hidden" 
          }}
          priority
        />
      </div>
    </div>
  );
}
