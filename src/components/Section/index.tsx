"use client";
import { useDividers } from "@/contexts/DividersContext";
import { ElementType, ReactNode, useEffect, useRef } from "react";

type Variant = "primary" | "secondary";

interface SectionProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  id?: string;
  as?: ElementType;
}

export default function Section({
  children,
  variant = "primary",
  className = "snap",
  id,
  as: Component = "section",
}: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { setVariant } = useDividers();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            setVariant(variant);
          }
        });
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
        rootMargin: "-20% 0px -20% 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [variant, setVariant]);

  return (
    <Component ref={sectionRef} className={className} id={id}>
      {children}
    </Component>
  );
}
