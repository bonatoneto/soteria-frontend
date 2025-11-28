"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedSvgLogoProps {
  className?: string;
  delay?: number;
  color?: string;
  isActive?: boolean; // Para controlar animação via prop externa (ex: menu)
  animateOnView?: boolean; // Para controlar se deve animar ao entrar na viewport
  closeDuration?: number; // Duração da transição ao fechar (em ms)
}

export default function AnimatedSvgLogo({
  className = "",
  delay = 0,
  color = "#737373",
  isActive,
  animateOnView = true,
  closeDuration = 800,
}: AnimatedSvgLogoProps) {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Se isActive é fornecido, use ele diretamente
  useEffect(() => {
    if (isActive !== undefined) {
      if (isActive) {
        // Ao abrir: aplica delay antes de começar a animação
        const timer = setTimeout(() => setIsVisible(true), delay);
        return () => clearTimeout(timer);
      } else {
        // Ao fechar: sem delay, animação reversa acontece imediatamente
        const timer = setTimeout(() => setIsVisible(false), 0);
        return () => clearTimeout(timer);
      }
    }
  }, [isActive, delay]);

  // Intersection Observer apenas se animateOnView for true e isActive não for fornecido
  useEffect(() => {
    if (!animateOnView || isActive !== undefined) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        } else {
          // Reseta a animação quando sai da viewport
          setIsVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [delay, animateOnView, isActive]);

  // Array de paths do SVG Soteria - Logo.svg
  const paths = [
    "M175.7,359.3c-12.2,8.5-28.4,12.7-48.4,12.7s-40.8-5.6-53.9-16.7c-13.1-11.2-19.9-26.5-20.8-46.2H2c.4,20.4,5.6,38.2,15.6,53.5,10,15.3,24.3,27.2,42.8,35.8,18.5,8.6,40.6,12.9,66.3,12.9s45-4.1,63-12.1c17.8-8,31.5-19,41.2-33,9.7-13.9,14.4-29.3,14.4-46.2s-7.7-40.7-23.2-54.1c-15.4-13.4-37-22.6-64.7-27.6l-45.1-8.2c-16.9-3.1-29.3-7.9-37.3-14.1-8.1-6.2-12-14.9-12-25.9s5.3-22,15.6-29.4c10.3-7.4,24.3-11.2,41.6-11.2s35.4,4.3,47.3,12.9c11.9,8.6,18.7,21.4,20.8,38.2h51.2c-1.2-19.2-6.5-35.6-15.9-49.1-9.4-13.5-22.6-23.9-39.4-31.2-16.9-7.3-36.9-10.9-60.1-10.9s-41.1,3.6-58.1,10.9c-17.1,7.3-30.4,17.2-40,29.7-9.7,12.5-14.4,26.9-14.4,42.9s7.8,38.6,23.5,52.3c15.6,13.7,37.3,23.2,65,28.2l43.9,8.2c17.2,3.1,29.9,8.4,38.3,15.5,8.2,7.3,12.3,16.6,12.3,27.9s-6.1,25.4-18.3,33.8l-.6.4h0Z",
    "M380.1,392.5c21.6,12.5,46.3,18.9,74.1,18.9s51.7-6.3,73.5-18.9c21.6-12.5,38.6-30.3,50.8-53.3,12.2-22.9,18.3-49.3,18.3-79.1s-6.1-54.9-18.3-77.9c-12.2-22.9-29.2-40.7-50.8-53.5-21.6-12.8-46.2-19.1-73.5-19.1s-52.3,6.3-74.1,19.1c-21.6,12.8-38.5,30.6-50.6,53.5-12,22.9-18.1,49-18.1,77.9s6,56.1,18.1,79.1c12,22.9,28.8,40.7,50.6,53.3h0ZM375.9,202.3c7.2-16.6,17.6-29.6,31.3-38.8,13.7-9.2,29.3-13.9,46.9-13.9,26.9,0,48.4,10.2,64.7,30.3,16.3,20.2,24.3,46.9,24.3,80.3s-3.7,41.3-10.9,58.2c-7.2,16.8-17.6,30-31,39.4-13.4,9.4-29.2,14.1-47.3,14.1s-33.9-4.7-47.3-14.1-23.8-22.6-31-39.4c-7.2-16.8-10.9-36.3-10.9-58.2s3.7-41.2,10.9-57.9h.4,0Z",
    "M696.8,17.3v93.5h-54.2v41.8h54.2v162.9c0,19.9,3.7,36.2,11.1,48.5,7.5,12.3,17.2,21.3,29.5,26.8,12.2,5.5,26.2,8.2,41.8,8.2s11.9-.2,17.5-.8c5.6-.6,11-1.4,16.3-2.6v-43.5c-8.4,1.2-15.6,1.8-21.6,1.8-9.3,0-17-1.3-23.2-4.1-6.2-2.7-11-7.4-14.4-13.9-3.4-6.4-5.1-15-5.1-25.6v-157.6h60.1v-41.8h-60.1V17.4h-51.9Z",
    "M1137.4,260.2c0-30.6-5.3-57.1-15.6-79.7-10.4-22.6-25.7-40-45.7-52.3-20-12.3-44.4-18.5-72.8-18.5s-49.6,6.4-70.8,19.3c-21,12.9-37.5,30.8-49.4,53.5-11.9,22.7-17.7,48.4-17.7,77s5.7,59.6,17.1,82.3c11.5,22.7,27.6,40,48.8,51.7,21,11.7,46.1,17.7,74.9,17.7s48.4-4.4,67.1-13.3c18.7-8.8,33-20.4,43-35,10-14.4,16-30.6,18.1-48.2h-51.2c-3.2,20.4-11.9,35-25.9,43.8-14,8.8-30.9,13.3-50.6,13.3s-32-4.1-45.5-12.1c-13.4-8-24.1-19.7-31.9-35-7.8-15.3-12-33.6-12.3-54.7h220.4v-10h.2v.2ZM918.9,234.4c2-24.2,10.6-44.5,25.9-60.5,15.3-16.1,34.7-24.1,58.4-24.1s44.2,7.6,58.1,22.9c13.8,15.3,20.8,35.8,20.8,61.7h-163.2Z",
    "M1273,119.2h-51.7v283.5h51.7v-150c0-20.8,3.4-38.1,10.3-52.1,6.8-13.9,16.8-24.4,29.8-31.2,13.1-6.8,29-10.3,47.8-10.3s10.6.4,16.3,1.2v-50c-3.2-.4-7.6-.6-13.2-.6-21.3,0-39.9,5.3-55.6,15.5-15.9,10.4-27.6,24-35.2,40.8v-47.1.2l-.2.2Z",
    "M1503.6,17.9h-60.1v60.5h60.1V17.9Z",
    "M1448.2,161.8v241.8h51.8V120.2h-51.8v41.7h0Z",
    "M1742,228.4l-62,9.4c-28.5,4.3-51.7,13.7-69.6,28.2-17.8,14.4-26.8,34.5-26.8,59.9s4.4,32.5,13.2,45.6c8.8,13.1,20.9,23.3,36.1,30.3,15.3,7,32.1,10.6,50.6,10.6s39.6-4.1,55.1-12.3c15.4-8.2,26.8-19.8,34-34.8v38.2h49.4v-185.9c0-22-4.4-41-13.2-57.1-8.8-16.1-21.8-28.4-38.9-37-17.1-8.6-37.4-12.9-61.1-12.9s-43.6,4.5-61.1,13.5c-17.5,9.1-30.8,21-40,35.8-9.3,14.9-14.3,31.2-15,48.8h51.7c.9-18,7-32.2,18.7-42.6,11.6-10.4,28.2-15.5,50-15.5s31.3,4.4,42.2,13.3c10.9,8.8,16.3,20.9,16.3,36.2s-2.2,15-6.6,19.3-12,7.3-22.9,8.8h-.1,0ZM1771.5,254.7v41.8c0,14.9-3.5,28.2-10.5,39.6-7,11.6-16.6,20.5-28.9,27.1-12.2,6.4-26,9.7-41.2,9.7s-28-4.3-38.3-12.9c-10.3-8.6-15.4-19.9-15.4-34.2s5.4-25.3,16.3-33.6c10.9-8.2,25.4-14.1,43.9-17.7l42.2-7.6c8.8-1.6,15.9-3.3,21.4-5.3,5.4-1.9,8.9-4.3,10.5-7h0Z",
  ];

  return (
    <div ref={containerRef} className={className} style={{ overflow: 'visible' }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1824 421"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
        style={{ overflow: 'visible' }}
      >
        {paths.map((pathData, index) => {
          // Duração da transição: mais rápida ao fechar
          const transitionDuration = isVisible ? "1s" : `${closeDuration}ms`;

          return (
            <path
              key={index}
              d={pathData}
              fill={color}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                transition: `opacity ${transitionDuration} ease-out, transform ${transitionDuration} ease-out`,
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}
