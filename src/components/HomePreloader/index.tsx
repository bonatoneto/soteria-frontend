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
    const timer = setTimeout(() => setVisible(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const letters = TEXT.split("");
  const centerIndex = (letters.length - 1) / 2;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 bg-black z-[9999] flex items-center justify-center overflow-hidden"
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
          <iframe
            src="https://lottie.host/embed/a197254e-8815-4f9c-8be1-a852d3f7f670/7gPjoTjCAn.lottie"
            width="1200"
            height="800"
            style={{ border: "none" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
