/* eslint-disable @next/next/no-img-element */
"use client";

import gsap from "gsap";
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
    return <div className="absolute inset-0 top-1 md:top-3 flex items-center justify-center" style={{overflow: 'visible'}} />;
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center" style={{overflow: 'visible', padding: '2rem 0'}}>
      <div
        ref={imageRef}
        className="relative w-full h-full flex items-center justify-center"
        style={{
          opacity: 1,
          transformOrigin: "center center",
          overflow: 'visible',
          padding: '2rem 0'
        }}
      >
        <img
          src={src}
          alt="triangle"
          className="w-full h-auto scale-85 mt-2"
          style={{
            maxHeight: '85vh',
            objectFit: 'contain',
            display: 'block',
            overflow: 'visible',
          }}
        />
      </div>
    </div>
  );
}
