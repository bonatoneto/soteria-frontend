"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type TriangleStepProps = {
  external: string;
  first?: string; // peça que entra do canto inferior direito
  finally?: string; // peça que entra do canto inferior esquerdo
  labels?: {
    top?: string; // “estratégia”
    first?: string; // “pessoas” (região inferior direita)
    finally?: string; // “tech” (região inferior esquerda)
    centerTop?: string; // “orquestração”
    centerBottom?: string; // “soteria”
  };
};

const easeExpo = [0.22, 1, 0.36, 1] as const;

// util de label
function Label({
  children,
  x,
  y,
  align = "center",
  delay = 0,
}: {
  children: React.ReactNode;
  x: string; // ex: "50%"
  y: string; // ex: "8%"
  align?: "center" | "left" | "right";
  delay?: number;
}) {
  const translate =
    align === "center"
      ? "translate(-50%, -50%)"
      : align === "left"
      ? "translate(0, -50%)"
      : "translate(-100%, -50%)";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1, y: -6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: easeExpo, delay }}
      className="absolute pointer-events-none select-none text-[#737373] text-[1.852vh]"
      style={{
        left: x,
        top: y,
        transform: translate,
        letterSpacing: "-0.01em",
        lineHeight: 1.1,
        whiteSpace: "nowrap",
        textAlign: align === "center" ? "center" : align,
      }}
    >
      {children}
    </motion.div>
  );
}

export default function TriangleStep({
  external,
  first,
  finally: last,
  labels,
}: TriangleStepProps) {
  return (
    <div className="relative w-full h-dvh flex items-center justify-center">
      {/* Área visual comum (tamanho/ratio do triângulo) */}
      <div className="relative w-[min(85vmin,100vw)] aspect-square mt-6">
        {/* BASE fora do clip-path (não é recortada) */}
        <motion.div
          initial={{ opacity: 0.6, scale: 0.995 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: easeExpo }}
          className="absolute inset-0"
        >
          <Image
            src={external}
            alt="triangle-base"
            fill
            className="object-contain"
            priority
          />
        </motion.div>

        {/* Label TOP - fora do clipPath para centralização perfeita */}
        {labels?.top && (
          <Label x="50%" y="33%" align="center" delay={0.05}>
            {labels.top}
          </Label>
        )}

        {/* WRAPPER com clip-path só para peças + labels internos */}
        <div
          className="absolute inset-0 mb-5"
          style={{
            // triângulo um tiquinho expandido para evitar "comer" borda
            clipPath: "polygon(50% -0%, 98.5% 100%, -0% 102%)",
            contain: "paint",
            willChange: "transform",
          }}
        >
          {/* Peça 'first' (inferior direita) */}
          {first && (
            <motion.div
              initial={{
                opacity: 0,
                x: "12vw",
                y: "12vh",
                rotate: 6,
                scale: 1.000,
              }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1.000 }}
              transition={{ duration: 0.9, ease: easeExpo }}
              className="absolute inset-0"
            >
              <Image
                src={first}
                alt="triangle-first"
                fill
                className="object-contain"
              />
            </motion.div>
          )}

          {/* Peça 'finally' (inferior esquerda) */}
          {last && (
            <motion.div
              initial={{
                opacity: 0,
                x: "-12vw",
                y: "12vh",
                rotate: -6,
                scale: 1.002,
              }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1.002 }}
              transition={{ duration: 0.9, ease: easeExpo, delay: 0.05 }}
              className="absolute inset-0"
            >
              <Image
                src={last}
                alt="triangle-finally"
                fill
                className="object-contain"
              />
            </motion.div>
          )}

          {/* LABELS — dentro do clip para nunca vazarem */}
          {labels?.first && (
            // região inferior direita
            <Label x="69%" y="79%" align="center" delay={0.15}>
              {labels.first}
            </Label>
          )}

          {labels?.finally && (
            // região inferior esquerda
            <Label x="31%" y="79%" align="center" delay={0.2}>
              {labels.finally}
            </Label>
          )}

          {(labels?.centerTop || labels?.centerBottom) && (
            <div className="absolute left-1/2 top-[65%] -translate-x-1/2 -translate-y-1/2 text-center text-[#C6C4C4] pointer-events-none select-none">
              {labels.centerTop && (
                <motion.div
                  className="text-[1.852vh]"
                  initial={{ opacity: 0, scale: 0.9, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: easeExpo, delay: 0.1 }}
                  style={{
                    letterSpacing: "-0.01em",
                    lineHeight: 1.1,
                  }}
                >
                  {labels.centerTop}
                </motion.div>
              )}
              {labels.centerBottom && (
                <motion.div
                  className="text-[1.852vh] text-[#737373] mt-[3.102vh]"
                  initial={{ opacity: 0, scale: 0.9, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: easeExpo, delay: 0.18 }}
                  style={{
                    letterSpacing: "-0.01em",
                    lineHeight: 1.1,
                  }}
                >
                  {labels.centerBottom}
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
