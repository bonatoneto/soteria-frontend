import GridContainer, { GridItem } from "@/components/GridContainer";
import { AnimatePresence, cubicBezier, motion } from "framer-motion";
import Image from "next/image";
import { MouseEvent, useEffect, useRef, useState } from "react";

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
    transition: { ease: easeExpo, duration: 0.75 },
  },
};

export type ServicesPreviewProps = {
  uid: string;
  title: string;
  /** imagem que deve aparecer à direita, embaixo */
  sideImage: string;
  /** 3 textos que ficam abaixo do título, em colunas */
  texts_one: [string, string, string];
  texts_two: [string, string, string];
  texts_three: [string, string, string];
};

export default function ServicesPreview({
  title,
  sideImage,
  texts_one,
  texts_three,
  texts_two,
}: ServicesPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const isTransitioningRef = useRef(false);

  const pages = [texts_one, texts_two, texts_three];

  const handleNavigate = (direction: 1 | -1) => {
    if (isTransitioningRef.current) return;
    const next = carouselIndex + direction;
    if (next < 0 || next >= pages.length) return;

    isTransitioningRef.current = true;
    setDir(direction);
    setCarouselIndex(next);

    setTimeout(() => {
      isTransitioningRef.current = false;
    }, 700);
  };

  // wheel local: troca página e bloqueia bolha enquanto anima
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    let lastWheelTime = 0;
    const wheelCooldown = 100;
    const deltaThreshold = 50;

    const onWheel = (e: WheelEvent) => {
      // Se já está em transição, bloqueia TUDO
      if (isTransitioningRef.current) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      const atFirst = carouselIndex === 0;
      const atLast = carouselIndex === pages.length - 1;
      const direction = e.deltaY > 0 ? 1 : -1;

      // Nas bordas, deixa o evento subir para o FullpageScroller
      if ((atFirst && direction < 0) || (atLast && direction > 0)) {
        return;
      }

      // No miolo, controla a transição e bloqueia o scroll nativo
      e.preventDefault();
      e.stopPropagation();

      // Verifica se o delta é suficiente
      if (Math.abs(e.deltaY) < deltaThreshold) {
        return;
      }

      // Cooldown entre eventos
      const now = Date.now();
      if (now - lastWheelTime < wheelCooldown) {
        return;
      }
      lastWheelTime = now;

      const next = carouselIndex + direction;
      if (next < 0 || next >= pages.length) return;

      // Marca como transitando IMEDIATAMENTE
      isTransitioningRef.current = true;
      setDir(direction);
      setCarouselIndex(next);

      setTimeout(() => {
        isTransitioningRef.current = false;
      }, 700);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [carouselIndex, pages.length]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const slide = {
    initial: (direction: 1 | -1) => ({
      opacity: 0,
      x: direction > 0 ? "100%" : "-100%",
    }),
    animate: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: easeExpo },
    },
    exit: (direction: 1 | -1) => ({
      opacity: 0,
      x: direction > 0 ? "-100%" : "100%",
      transition: { duration: 0.5, ease: easeExpo },
    }),
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden"
      variants={containerStagger}
      initial="hidden"
      whileInView="show"
      viewport={{ amount: 0.6, once: false }}
    >
      {/* Sem background aqui; usamos apenas o grid e posicionamos a imagem */}
      <GridContainer cols={12} rows={2} textMiddle={false}>
        {/* Título no topo (linha 1), ocupando a largura toda */}
        <motion.h2
          variants={itemFadeUp}
          initial={false}
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          className="flex items-end text-[clamp(3.75rem,8vw,10rem)] leading-[clamp(3.75rem,8vw,9rem)] col-span-2 col-start-1 text-[#737373]"
        >
          {title}
        </motion.h2>

        {/* Carousel inline: linha 2, usando GridItem para cada coluna */}
        <GridItem
          colStart={2}
          colSpan={1}
          rowStart={2}
          className="relative h-full flex items-center"
        >
          <div ref={carouselRef} className="h-full flex items-center w-full absolute inset-0">
            <AnimatePresence custom={dir} mode="wait">
              <motion.div
                key={carouselIndex}
                custom={dir}
                variants={slide}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <p
                  className="text-[#C6C4C4] whitespace-pre-line text-base"
                  style={{ lineHeight: 1.6 }}
                >
                  {pages[carouselIndex][0]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </GridItem>

        <GridItem
          colStart={3}
          colSpan={2}
          rowStart={2}
          className="relative h-full flex items-center"
        >
          <div className="h-full flex items-center">
            <AnimatePresence custom={dir} mode="wait">
              <motion.div
                key={carouselIndex}
                custom={dir}
                variants={slide}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <p
                  className="text-[#C6C4C4] whitespace-pre-line text-base"
                  style={{ lineHeight: 1.6 }}
                >
                  {pages[carouselIndex][1]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </GridItem>

        <GridItem
          colStart={5}
          colSpan={2}
          rowStart={2}
          className="relative h-full flex items-center"
        >
          <div className="h-full flex items-center">
            <AnimatePresence custom={dir} mode="wait">
              <motion.div
                key={carouselIndex}
                custom={dir}
                variants={slide}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <p
                  className="text-[#C6C4C4] whitespace-pre-line text-base"
                  style={{ lineHeight: 1.6 }}
                >
                  {pages[carouselIndex][2]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </GridItem>

        {/* Botões de navegação do carousel */}
        <motion.div
          variants={itemFadeUp}
          className="hidden lg:flex col-span-1 col-start-6 row-start-2 gap-3 mb-16"
        >
          <button
            onClick={() => handleNavigate(-1)}
            disabled={carouselIndex === 0}
            className="transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Página anterior"
          >
            <Image
              className="cursor-pointer w-8 h-8 sm:w-10 sm:h-10 lg:w-7 lg:h-7"
              src="/assets/icons/arrow-left.svg"
              alt="icone de seta direcionada pra esquerda destinada a voltar página"
              height={20}
              width={20}
            />
          </button>
          <button
            onClick={() => handleNavigate(1)}
            disabled={carouselIndex === pages.length - 1}
            className="transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Próxima página"
          >
            <Image
              className="cursor-pointer w-8 h-8 sm:w-10 sm:h-10 lg:w-7 lg:h-7"
              src="/assets/icons/arrow-right.svg"
              alt="icone de seta direcionada pra direita destinada a avançar página"
              height={20}
              width={20}
            />
          </button>
        </motion.div>

        {/* Imagem na direita, parte inferior (linha 2, colunas 5-6) */}
        <GridItem
          colSpan={13}
          colStart={1}
          rowStart={2}
          rowEnd={3}
          className="hidden lg:block relative overflow-hidden h-full lg:col-start-7! lg:row-end-3!"
        >
          <motion.div variants={itemFadeUp} className="h-full w-full">
            <Image
              src={sideImage}
              alt={title}
              fill
              className="object-cover object-top"
              priority
            />
          </motion.div>
        </GridItem>
      </GridContainer>

      {/* Callout seguindo o mouse (se quiser manter) */}
      <motion.div
        variants={itemFadeUp}
        className="pointer-events-none absolute z-50"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          transform: "translate(-50%, -50%)",
        }}
      ></motion.div>
    </motion.div>
  );
}
