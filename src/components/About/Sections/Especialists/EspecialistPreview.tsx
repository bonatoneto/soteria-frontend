import GridContainer, { GridItem } from "@/components/GridContainer";
import { cubicBezier, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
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
  linkLinkedin?: string;
};

export default function EspecialistPreview({
  title,
  text,
  cover,
  linkLinkedin,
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

    // Se já está no final, não faz nada
    if (isAtEnd) return;

    // Calcula quanto ainda falta mostrar
    const remainingHeight = textHeight - containerHeight - translateY;

    // Move apenas o necessário para mostrar o conteúdo restante
    // Limita ao máximo que pode subir
    const newTranslate = Math.min(
      translateY + remainingHeight,
      textHeight - containerHeight
    );

    setTranslateY(newTranslate);

    // Verifica se chegou ao final
    const isNowAtEnd = newTranslate >= (textHeight - containerHeight - 5);
    setIsAtEnd(isNowAtEnd);
  }, [translateY, isAtEnd]);

  const handleReadLess = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setTranslateY(0);
    setIsAtEnd(false);
  }, []);

  return (
    <GridContainer cols={12} rows={2} textMiddle={false}>
      <motion.h2
        variants={itemFadeUp}
        initial={false}
        className="flex items-end text-[3.5rem] md:text-lg-title col-span-5 col-start-1 row-start-1 leading-[95%] text-[#737373] relative z-10"
      >
        {title}
      </motion.h2>

      <GridItem
        colStart={1}
        colEnd={12}
        className="mb-6 pt-6 md:pt-0 flex h-full items-start md:items-center relative 2xl:col-start-3! lg:col-end-7!"
      >
        <div className="relative w-full h-[85%] md:h-full flex flex-col">
          <motion.div
            ref={textContainerRef}
            variants={itemFadeUp}
            className="relative text-[#737373] flex overflow-hidden mt-6 will-change-transform items-start md:items-center h-full"
            style={{ transform: "translateZ(0)" }}
          >
            <p
              ref={textRef}
              className="whitespace-pre-line wrap-break-word text-xs md:text-rp-text leading-rp-text transition-transform duration-500 ease-out overflow-hidden!"
              style={{ transform: `translateY(-${translateY}px)` }}
              dangerouslySetInnerHTML={{ __html: text }}
            ></p>
          </motion.div>

          <div className="flex md:hidden gap-2 items-center mt-4  text-[#737373] text-xs underline underline-offset-4">
            {needsReadMore && (
              <div className="sm:hidden flex gap-4 underline underline-offset-4">
                {!isAtEnd ? (
                  <button onClick={handleReadMore}>Ver mais</button>
                ) : (
                  <button onClick={handleReadLess}>Ver menos</button>
                )}
              </div>
            )}
            <Link
              href={linkLinkedin || ""}
              target="_blank"
              rel="noopener noreferrer"
            >
              Linkedin
            </Link>
          </div>
        </div>
      </GridItem>
      <ViewInline
        label="Linkedin"
        className="col-span-13 col-start-1 row-start-1 row-end-2 relative h-full lg:col-start-8! lg:row-end-3! -mr-4 md:-mr-12 overflow-hidden"
      >
        <motion.div variants={itemFadeUp} className="h-full w-full">
          <Link
            href={linkLinkedin || ""}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-full min-h-full"
          >
            <Image
              src={cover}
              alt={title}
              fill
              className="object-cover min-h-full min-w-full pb-0 lg:pb-18"
              priority
            />
          </Link>
        </motion.div>
      </ViewInline>
    </GridContainer>
  );
}
