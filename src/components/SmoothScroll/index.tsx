"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactNode, useEffect, useRef } from "react";
import "./styles.css";

// Registra o plugin ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type SmoothScrollProps = {
  children: ReactNode;
  enableSnap?: boolean;
};

export default function SmoothScroll({
  children,
  enableSnap = true,
}: SmoothScrollProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enableSnap || !wrapperRef.current) return;

    const iteration = 0;
    const time = 2;
    const cards = gsap.utils.toArray(".snap");
    const totalDuration = cards.length;
    const spacing = 1;
    const snap = gsap.utils.snap(spacing);

    if (cards.length === 0) return;

    // Animação principal
    const animation = gsap
      .timeline({
        paused: true,
        defaults: { ease: "none" },
      })
      .to(wrapperRef.current, {
        yPercent: -100,
        duration: totalDuration,
        immediateRender: false,
      });

    // Scrub suave
    const scrub = gsap.to(animation, {
      totalTime: 0,
      duration: time,
      ease: "power2",
      paused: true,
    });

    // ScrollTrigger
    const trigger = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: "top top",
      end: `+=${(totalDuration - 1) * 100}%`,
      pin: wrapperRef.current,
      onUpdate: (self) => {
        scrub.vars.totalTime = snap(
          (iteration + self.progress) * animation.duration()
        );
        scrub.invalidate().restart();
      },
    });

    // Cleanup
    return () => {
      trigger.kill();
      animation.kill();
      scrub.kill();
    };
  }, [enableSnap]);

  return (
    <div ref={wrapperRef} className="lenis-wrapper">
      {children}
    </div>
  );
}
