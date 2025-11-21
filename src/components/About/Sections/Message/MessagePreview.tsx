"use client";

import GridContainer from "@/components/GridContainer";
import { cubicBezier, motion } from "framer-motion";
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

export type CasePreviewProps = {
  title: string;
  cover: string;
  uid: string;
  /** novo: três colunas com logo e texto */
  items: { logo: string; text: string }[];
};

export default function MessagePreview({
  title,
  cover,
  items,
}: CasePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollLeft = scrollRef.current.scrollLeft;
    const itemWidth = scrollRef.current.offsetWidth;
    const newIndex = Math.round(scrollLeft / itemWidth);
    setCurrentIndex(newIndex);
  };

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return;

    scrollElement.addEventListener("scroll", handleScroll);
    return () => scrollElement.removeEventListener("scroll", handleScroll);
  }, []);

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
      <GridContainer cover={cover} cols={12} rows={2}>
        {/* Título — mantém exatamente sua config */}

        <div className="mt-16 flex h-full items-center col-span-12">
          <motion.h2
            variants={itemFadeUp}
            initial={false}
            className="text-[#C6C4C4] md:wrap-break-word md:hyphens-auto text-2xl leading-[120%] md:text-lg-text md:leading-lg-text text-left"
          >
            {title}
          </motion.h2>
        </div>

        {/* Desktop: Grid normal */}

        {/* Item 1 */}
        <div className="hidden lg:block col-start-3 col-span-2">
          <motion.div
            variants={itemFadeUp}
            className="flex flex-col gap-10 items-start w-full"
          >
            <div className="w-full flex items-start justify-start">
              <Image
                src={items[0]?.logo}
                alt="logo-1"
                width={240}
                height={120}
                className="h-auto max-h-[8vh] w-auto max-w-[9.259vh] object-contain"
                priority
              />
            </div>
            <p
              className="text-[#C6C4C4] whitespace-pre-line text-[clamp(0.75rem,0.80vw,1.125rem)]"
              style={{ lineHeight: 1.6 }}
            >
              {items[0]?.text}
            </p>
          </motion.div>
        </div>

        {/* Item 2 */}
        <div className="hidden lg:block col-start-6 col-span-2">
          <motion.div
            variants={itemFadeUp}
            className="flex flex-col gap-10 items-start w-full"
          >
            <div className="w-full flex items-start justify-start">
              <Image
                src={items[1]?.logo}
                alt="logo-2"
                width={240}
                height={120}
                className="h-auto max-h-[8vh] w-auto max-w-[9.259vh] object-contain"
              />
            </div>
            <p
              className="text-[#C6C4C4] whitespace-pre-line text-[clamp(0.75rem,0.80vw,1.125rem)]"
              style={{ lineHeight: 1.6 }}
            >
              {items[1]?.text}
            </p>
          </motion.div>
        </div>

        {/* Item 3 */}
        <div className="hidden lg:block col-start-9 col-span-2">
          <motion.div
            variants={itemFadeUp}
            className="flex flex-col gap-10 items-start w-full"
          >
            <div className="w-full flex items-start justify-start">
              <Image
                src={items[2]?.logo}
                alt="logo-3"
                width={240}
                height={120}
                className="h-auto max-h-[8vh] w-auto max-w-[9.259vh] object-contain"
              />
            </div>
            <p
              className="text-[#C6C4C4] whitespace-pre-line text-[clamp(0.75rem,0.80vw,1.125rem)]"
              style={{ lineHeight: 1.6 }}
            >
              {items[2]?.text}
            </p>
          </motion.div>
        </div>

        {/* Mobile/Tablet: Carousel */}
        <div className="lg:hidden col-span-12 row-start-2 flex flex-col items-center h-full mt-14">
          {/* Scroll container */}
          <div
            ref={scrollRef}
            className="w-full flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {items.map((item, idx) => (
              <div
                key={idx}
                className="shrink-0 w-full snap-center px-18 flex flex-col items-start"
              >
                <div className="w-full flex items-center justify-start mb-4">
                  <Image
                    src={item.logo}
                    alt={`logo-${idx + 1}`}
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="w-auto h-auto"
                    priority={idx === 0}
                  />
                </div>
                <p className="text-[#737373] text-sm w-full text-justify hyphens-auto leading-sm-text">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* Indicadores em retângulos */}
          <div className="flex gap-2 mt-8">
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (scrollRef.current) {
                    scrollRef.current.scrollTo({
                      left: idx * scrollRef.current.offsetWidth,
                      behavior: "smooth",
                    });
                  }
                }}
                className={`h-1 rounded-sm transition-all duration-300 ${
                  idx === currentIndex
                    ? "bg-basic-off-white w-6"
                    : "bg-basic-gray-02 w-6"
                }`}
                aria-label={`Ir para item ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </GridContainer>

      {/* Callout segue o mouse */}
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
