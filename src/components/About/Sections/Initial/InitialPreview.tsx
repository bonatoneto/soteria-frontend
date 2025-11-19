import Link from "next/link";
import { MouseEvent, useEffect, useRef, useState } from "react";
import GridContainer from "@/components/GridContainer";
import View from "./View";
import { motion } from "framer-motion";
import { cubicBezier } from "framer-motion";

export const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

export const containerStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      ease: easeExpo,
      duration: 1,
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

export default function InitialPreview({
  title,
  text,
  cover,
  uid,
}: CasePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // 🔥 SOLUÇÃO: inicializar com null para evitar hydration mismatch
  const [titleSpacing, setTitleSpacing] = useState<number | null>(null);

  // 🔥 SOLUÇÃO: estado para controlar se o componente montou no cliente
  const [mounted, setMounted] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });
  };

  // 🔥 SOLUÇÃO: marcar componente como montado
  useEffect(() => {
    setMounted(true);
  }, []);

  // 🔥 SOLUÇÃO: atualizar espaçamento apenas após montagem
  useEffect(() => {
    if (!mounted) return;

    const updateSpacing = () => {
      if (window.innerWidth < 768) {
        setTitleSpacing(16); // mobile: 16px
      } else {
        setTitleSpacing(80); // desktop: 80px
      }
    };

    updateSpacing();
    window.addEventListener("resize", updateSpacing);

    return () => {
      window.removeEventListener("resize", updateSpacing);
    };
  }, [mounted]);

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
        <GridContainer cover={cover}>
          <motion.h2
            variants={itemFadeUp}
            initial={false}
            className="w-full flex items-end text-[#C6C4C4] whitespace-nowrap text-[clamp(3.75rem,8vw,10rem)] leading-[clamp(3.75rem,8vw,9rem)]"
            style={{
              // 🔥 SOLUÇÃO: aplicar margin apenas após montagem, caso contrário usa classe Tailwind
              marginRight:
                titleSpacing !== null ? `${titleSpacing}px` : undefined,
            }}
          >
            {title}
          </motion.h2>

          <motion.p
            variants={itemFadeUp}
            // 🔥 SOLUÇÃO: remover quebras de linha e espaços extras da className
            className="text-[clamp(0.75rem,1vw,1.125rem)] mb-12 col-start-1 col-span-12 lg:col-span-2 lg:col-start-5 row-start-2 row-end-3 place-self-center"
          >
            {text}
          </motion.p>
        </GridContainer>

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
