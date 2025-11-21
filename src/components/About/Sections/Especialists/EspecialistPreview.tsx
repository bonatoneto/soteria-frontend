import GridContainer, { GridItem } from "@/components/GridContainer";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { cubicBezier, motion } from "framer-motion";
import Image from "next/image";
import ViewInline from "./ViewInline";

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
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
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
  const textContainerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [translateY, setTranslateY] = useState(0);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const [needsReadMore, setNeedsReadMore] = useState(false);
  const maxTranslateRef = useRef(0);

  // Verifica se o texto precisa do botão "ver mais"
  useEffect(() => {
    const checkOverflow = () => {
      const container = textContainerRef.current;
      const textEl = textRef.current;
      if (!container || !textEl) return;

      // Verifica se o elemento está visível
      const containerRect = container.getBoundingClientRect();
      if (containerRect.height === 0) return; // Elemento não está visível

      const containerHeight = containerRect.height;
      const textHeight = textEl.offsetHeight;

      const needsButton = textHeight > containerHeight + 5;
      setNeedsReadMore(needsButton);

      // Calcula o máximo de translate
      maxTranslateRef.current = Math.max(0, textHeight - containerHeight);
    };

    // Aguarda um pouco mais para garantir que o layout esteja pronto
    const timeoutId = setTimeout(checkOverflow, 150);

    // Verifica periodicamente até o elemento estar visível
    const intervalId = setInterval(() => {
      const container = textContainerRef.current;
      if (container) {
        const rect = container.getBoundingClientRect();
        if (rect.height > 0) {
          checkOverflow();
          clearInterval(intervalId);
        }
      }
    }, 200);

    window.addEventListener("resize", checkOverflow);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
      window.removeEventListener("resize", checkOverflow);
    };
  }, [text]);

  const handleReadMore = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const container = textContainerRef.current;
    const textEl = textRef.current;
    if (!container || !textEl) return;

    const containerHeight = container.clientHeight;
    const textHeight = textEl.offsetHeight;
    const maxTranslate = Math.max(0, textHeight - containerHeight);

    // Vai direto até o final do texto
    setTranslateY(maxTranslate);
    setIsAtEnd(true);
  }, []);

  const handleReadLess = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setTranslateY(0);
    setIsAtEnd(false);
  }, []);

  return (
    <Link
      href={`https://www.linkedin.com/in/bonatoneto/`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <GridContainer cols={12} rows={2} textMiddle={false}>
        <motion.h2
          variants={itemFadeUp}
          initial={false}
          className="flex items-end text-[3.5rem] md:text-lg-title col-span-4 col-start-1 row-start-1 leading-[95%] text-[#737373] relative z-10"
        >
          {title}
        </motion.h2>

        <GridItem
          colStart={1}
          colEnd={12}
          className="mb-6 pt-6 md:pt-0 flex h-full items-center relative 2xl:col-start-3! lg:col-end-6!"
        >
          <div className="relative w-full h-[80%] flex flex-col">
            <motion.div
              ref={textContainerRef}
              variants={itemFadeUp}
              className="relative text-[#737373] flex-1 overflow-hidden will-change-transform"
              style={{ transform: "translateZ(0)" }}
            >
              <p
                ref={textRef}
                className="relative whitespace-pre-line wrap-break-word text-xs md:text-base leading-[120%] transition-transform duration-500 ease-out overflow-hidden"
                style={{ transform: `translateY(-${translateY}px)` }}
                dangerouslySetInnerHTML={{ __html: text }}
              ></p>
            </motion.div>

            {needsReadMore && (
              <div className="sm:hidden mt-4 flex gap-4">
                {!isAtEnd ? (
                  <button
                    onClick={handleReadMore}
                    className="text-[#737373] text-xs underline underline-offset-4 hover:text-white transition-colors"
                  >
                    Ver mais
                  </button>
                ) : (
                  <button
                    onClick={handleReadLess}
                    className="text-[#737373] text-xs underline underline-offset-4 hover:text-white transition-colors"
                  >
                    Ver menos
                  </button>
                )}
              </div>
            )}
          </div>
        </GridItem>
        <GridItem
          colSpan={13}
          colStart={1}
          rowStart={1}
          rowEnd={2}
          className="relative overflow-hidden h-full lg:col-start-8! lg:row-end-3!"
        >
          <motion.div variants={itemFadeUp} className="h-full w-full">
            <Image
              src={cover}
              alt={title}
              fill
              className="object-cover object-top"
              priority
            />
          </motion.div>
        </GridItem>
      </GridContainer>
      <ViewInline />
    </Link>
  );
}
