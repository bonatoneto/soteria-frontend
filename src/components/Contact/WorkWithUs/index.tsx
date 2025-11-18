import Link from "next/link";
import { MouseEvent, useRef, useState } from "react";
import GridContainer from "@/components/GridContainer";
import View from "./View";
import { motion } from "framer-motion";
import { cubicBezier } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

export const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

export const containerStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      ease: easeExpo,
      duration: 1,
      // controla o escalonamento dos filhos
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

export const itemFadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      ease: easeExpo,
      duration: 0.75,
    },
  },
};

export type CasePreviewProps = {
  title: string;
  text: string;
  cover: string;
  uid: string;
};

export default function EspecialistPreview({
  title,
  text,
  cover,
  uid,
}: CasePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });
  };

  return (
    <Link href={`/cases/${uid}`}>
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative overflow-hidden"
        variants={containerStagger}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.6, once: false }}
      >
        <GridContainer cols={6} rows={2}>
          {/* Título à esquerda */}
          <motion.h2
            variants={itemFadeUp}
            initial={false}
            className="flex items-end text-[14.81vh] col-span-2 col-start-1 leading-[95%] text-[#737373]"
          >
            {title}
          </motion.h2>

          {/* Texto no meio */}
          <div className="col-span-2 col-start-1 row-start-2 row-end-2 place-self-center mb-16">
            <motion.div
              variants={itemFadeUp}
              className="relative max-h-[38vh] overflow-y-auto pr-3 text-[#737373] break-words hyphens-auto custom-scroll"
              style={{
                WebkitOverflowScrolling: "touch",
                maskImage:
                  "linear-gradient(180deg, #000 85%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(180deg, #000 85%, transparent 100%)",
                scrollbarWidth: "thin",
                scrollbarColor: "#8c8c8c transparent",
              }}
              onWheel={(e) => {
                const el = e.currentTarget;
                const atTop = el.scrollTop === 0;
                const atBottom =
                  el.scrollHeight - el.scrollTop === el.clientHeight;
                const goingUp = e.deltaY < 0;
                const goingDown = e.deltaY > 0;
                if ((goingUp && !atTop) || (goingDown && !atBottom))
                  e.stopPropagation();
              }}
            >
              <motion.div className="flex flex-col mb-2">
                <motion.div className="flex items-center gap-56">
                  {"[Nome do Cargo]"}
                  <ChevronDown size={"2.222vh"} />
                </motion.div>
                <motion.div className="w-full border border-[#737373]" />
              </motion.div>

              <motion.div className="flex flex-col mb-2">
                <motion.div className="flex items-center gap-56">
                  {"[Nome do Cargo]"}
                  <ChevronDown size={"2.222vh"} />
                </motion.div>
                <motion.div className="w-full border border-[#737373]" />
              </motion.div>

              <motion.div className="flex flex-col mb-2">
                <motion.div className="flex items-center gap-56">
                  {"[Nome do Cargo]"}
                  <ChevronDown size={"2.222vh"} />
                </motion.div>
                <motion.div className="w-full border border-[#737373]" />
              </motion.div>

              <motion.div className="flex flex-col mb-2">
                <motion.div className="flex items-center gap-56">
                  {"[Nome do Cargo]"}
                  <ChevronDown size={"2.222vh"} />
                </motion.div>
                <motion.div className="w-full border border-[#737373]" />
              </motion.div>
            </motion.div>
          </div>

          {/* 🖼️ Imagem à direita - CORRIGIDA */}
          <motion.div
            variants={itemFadeUp}
            className="col-start-5 col-span-2 row-start-1 row-end-3 justify-self-end self-center relative"
            style={{ height: "88.797vh", width: "59.353vh" }}
          >
            <Image
              src={cover}
              alt={title}
              fill
              className="object-cover rounded-lg"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </GridContainer>

        {/* Callout que segue o mouse */}
        <motion.div
          variants={itemFadeUp}
          className="pointer-events-none absolute z-50"
          style={{
            left: mousePosition.x,
            top: mousePosition.y,
            transform: "translate(-50%, -50%)",
          }}
        >
          <View />
        </motion.div>
      </motion.div>
    </Link>
  );
}
