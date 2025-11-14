"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
}

export default function AnimatedText({
  text,
  className = "",
  delay = 0,
  staggerDelay = 100,
}: AnimatedTextProps) {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  const letters = text.split("");

  return (
    <h2 ref={containerRef} className={className} style={{ display: "flex" }}>
      {letters.map((letter, index) => (
        <span
          key={index}
          className="transition-opacity duration-10000 ease-out leading-[100%]"
          style={{
            opacity: isVisible ? 1 : 0,
            transitionDelay: isVisible ? `${index * staggerDelay}ms` : "0ms",
          }}
        >
          {letter}
        </span>
      ))}
    </h2>
  );
}
