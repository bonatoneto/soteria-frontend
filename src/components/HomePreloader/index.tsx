"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimation } from "framer-motion";
import AnimatedSvgLogo from "../AnimatedSvgLogo";

const TEXT = "orchestrating the transition to the future.";

type AnimatedLetterProps = {
  char: string;
  index: number;
  centerIndex: number;
};

function AnimatedLetter({ char, index, centerIndex }: AnimatedLetterProps) {
  const controls = useAnimation();

  useEffect(() => {
    const distanceFromCenter = Math.abs(index - centerIndex);

    // Entrada: centro primeiro, laterais depois
    const delayIn = 200 + distanceFromCenter * 60; // ms

    // Saída: começa no centro e vai para as laterais
    const baseOut = 3200; // quando começa o "sumir"
    const delayOut = baseOut + distanceFromCenter * 60; // ms

    // anima entrada
    controls.start({
      opacity: 1,
      transition: {
        delay: delayIn / 1000,
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1],
      },
    });

    // agenda saída
    const timeout = setTimeout(() => {
      controls.start({
        opacity: 0,
        transition: {
          duration: 0.4,
          ease: [0.42, 0, 0.58, 1],
        },
      });
    }, delayOut);

    return () => clearTimeout(timeout);
  }, [centerIndex, index, controls]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={controls}
      style={{
        display: "inline-block",
        whiteSpace: char === " " ? "pre" : "normal",
      }}
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
}

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // mantém o preloader 5s
    const timer = setTimeout(() => setVisible(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const letters = TEXT.split("");
  const centerIndex = (letters.length - 1) / 2;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 bg-black z-[9999] flex flex-col justify-between overflow-hidden"
          initial={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{
            opacity: 0,
            scale: 0.96,
            filter: "blur(10px)",
            transition: {
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
        >
          <div className="h-full w-full flex items-center justify-center">
            <span className="text-[clamp(1rem,3.3vh,2.25rem)] text-white">
              {letters.map((char, index) => (
                <AnimatedLetter
                  key={index}
                  char={char}
                  index={index}
                  centerIndex={centerIndex}
                />
              ))}
            </span>
          </div>

          <div className="px-12">
            <AnimatedSvgLogo
              className="w-full relative"
              delay={200}
              staggerDelay={250}
              color="#464646"
              isActive={true}
              animateOnView={false}
              closeDuration={250}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
