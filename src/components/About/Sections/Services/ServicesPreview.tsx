import GridContainer, { GridItem } from "@/components/GridContainer";
import { AnimatePresence, cubicBezier, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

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
  /** Array de categorias com nome, imagem e slides */
  categories: Array<{
    name: string;
    cover: string;
    slides: Array<{
      content: string[];
    }>;
  }>;
};

export default function ServicesPreview({
  title,
  categories,
}: ServicesPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const isTransitioningRef = useRef(false);

  // Achatar todas as categorias em uma lista de slides com referência à categoria
  const allSlides = categories.flatMap((category, catIdx) =>
    category.slides.map((slide, slideIdx) => ({
      categoryName: category.name,
      categoryCover: category.cover,
      categoryIndex: catIdx,
      slideIndex: slideIdx,
      content: slide.content.map((text) => text.split("\n").filter((p) => p.trim())),
    }))
  );

  const totalSlides = allSlides.length;

  // Usar índice global para navegação
  const [globalIndex, setGlobalIndex] = useState(0);
  const currentSlideData = allSlides[globalIndex];

  const handleNavigate = (direction: 1 | -1) => {
    if (isTransitioningRef.current) return;
    const next = globalIndex + direction;
    if (next < 0 || next >= totalSlides) return;

    isTransitioningRef.current = true;
    setDir(direction);
    setGlobalIndex(next);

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

      const atFirst = globalIndex === 0;
      const atLast = globalIndex === totalSlides - 1;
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

      const next = globalIndex + direction;
      if (next < 0 || next >= totalSlides) return;

      // Marca como transitando IMEDIATAMENTE
      isTransitioningRef.current = true;
      setDir(direction);
      setGlobalIndex(next);

      setTimeout(() => {
        isTransitioningRef.current = false;
      }, 700);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [globalIndex, totalSlides]);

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
      className="relative overflow-hidden"
      variants={containerStagger}
      initial="hidden"
      whileInView="show"
      viewport={{ amount: 0.6, once: false }}
    >
      <GridContainer cols={12} rows={2} textMiddle={false}>
        {/* Título no topo (linha 1), ocupando a largura toda */}
        <GridItem
          colStart={1}
          colEnd={13}
          rowStart={1}
          className="relative z-20"
        >
          <motion.h2
            variants={itemFadeUp}
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            className="relative flex items-end text-[clamp(3.75rem,8vw,10rem)] leading-[clamp(3.75rem,8vw,9rem)] col-span-2 col-start-1 text-[#737373]"
          >
            {title}
          </motion.h2>
        </GridItem>

        {/* Carousel inline: linha 2, usando GridItem para cada coluna */}
        {/* Primeira coluna - Categoria */}
        <GridItem
          colStart={2}
          colSpan={1}
          rowStart={2}
          className="relative h-full flex items-center xl:col-start-1! 2xl:col-start-2!"
        >
          <div ref={carouselRef} className="h-full flex max-h-52">
            <AnimatePresence custom={dir} mode="wait">
              <motion.div
                key={`category-${globalIndex}`}
                custom={dir}
                variants={slide}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <p className="text-basic-gray-02 text-rp-text xl:pl-0 leading-rp-text">
                  {currentSlideData.categoryName}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </GridItem>

        {/* Segunda coluna - Primeiro conteúdo */}
        {currentSlideData.content[0] && (
          <GridItem
            colStart={4}
            colSpan={4}
            rowStart={2}
            className="relative h-full flex items-center xl:col-start-2! xl:col-span-2! 2xl:col-start-3!"
          >
            <div className="h-full flex max-h-52">
              <AnimatePresence custom={dir} mode="wait">
                <motion.div
                  key={`content-0-${globalIndex}`}
                  custom={dir}
                  variants={slide}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <div className="space-y-2">
                    {currentSlideData.content[0].map((paragraph: string, idx: number) => (
                      <p
                        key={idx}
                        className="text-basic-gray-02 pl-8 text-rp-text -indent-4.5 leading-rp-text pr-12"
                        dangerouslySetInnerHTML={{ __html: paragraph }}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </GridItem>
        )}

        {/* Terceira coluna - Segundo conteúdo */}
        {currentSlideData.content[1] && (
          <GridItem
            colStart={9}
            colSpan={4}
            rowStart={2}
            className="relative h-full flex items-center xl:col-start-5! xl:col-span-2!"
          >
            <div className="h-full flex max-h-52">
              <AnimatePresence custom={dir} mode="wait">
                <motion.div
                  key={`content-1-${globalIndex}`}
                  custom={dir}
                  variants={slide}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <div className="space-y-2">
                    {currentSlideData.content[1].map((paragraph: string, idx: number) => (
                      <p
                        key={idx}
                        className="text-basic-gray-02 text-rp-text -indent-4.5 pl-8 leading-rp-text pr-12"
                        dangerouslySetInnerHTML={{ __html: paragraph }}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </GridItem>
        )}

        {/* Botões de navegação do carousel */}
        <motion.div
          variants={itemFadeUp}
          className="hidden md:flex col-span-1 col-start-7 row-start-2 gap-3 mb-16"
        >
          <button
            onClick={() => handleNavigate(-1)}
            disabled={globalIndex === 0}
            className="opacity-60"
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
            disabled={globalIndex === totalSlides - 1}
            className="opacity-60"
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
          colStart={1}
          rowStart={1}
          colEnd={13}
          rowEnd={2}
          className="relative overflow-hidden h-full xl:col-start-8! xl:row-end-3! xl:row-start-2! -mr-14"
        >
          <motion.div variants={itemFadeUp} className="h-full w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={`image-${currentSlideData.categoryIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full"
              >
                <Image
                  src={currentSlideData.categoryCover}
                  alt={title}
                  fill
                  className="object-cover object-top"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </GridItem>
      </GridContainer>
    </motion.div>
  );
}
