"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, cubicBezier } from "framer-motion";
import GridContainer, { GridItem } from "@/components/GridContainer";
import type { ClientApresentationProps } from "@/components/HomeSections/ClientApresentation";
import Numbers from "@/components/Numbers";

type ClientsHorizontalProps = {
  clients: ClientApresentationProps[];
};

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

const textVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    filter: "blur(6px)",
    position: "absolute" as const,
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
    position: "relative" as const,
    transition: { duration: 0.7, ease: easeExpo },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
    filter: "blur(6px)",
    position: "absolute" as const,
    transition: { duration: 0.7, ease: easeExpo },
  }),
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: "0%",
    opacity: 1,
    transition: { duration: 0.7, ease: easeExpo },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0,
    transition: { duration: 0.7, ease: easeExpo },
  }),
};

export default function ClientsHorizontal({ clients }: ClientsHorizontalProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const animatingRef = useRef(false);

  const totalSlides = clients.length;
  const lastIndex = totalSlides - 1;

  const clamp = useCallback(
    (v: number) => Math.max(0, Math.min(v, lastIndex)),
    [lastIndex]
  );

  const goTo = useCallback(
    (next: number) => {
      if (animatingRef.current) return;
      const target = clamp(next);
      if (target === index) return;

      animatingRef.current = true;
      setDirection(next > index ? 1 : -1);
      setIndex(target);

      setTimeout(() => {
        animatingRef.current = false;
      }, 750);
    },
    [clamp, index]
  );

  // 🔥 NOVO: bloqueia o FullpageScroller quando este componente está ativo
  useEffect(() => {
    // Bloqueia quando o componente monta
    window.dispatchEvent(new Event("fullpage:block-scroll"));

    return () => {
      // Desbloqueia quando o componente desmonta
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
    };
  }, []);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (animatingRef.current) return;

    const delta = e.deltaY || e.deltaX || 0;
    if (Math.abs(delta) < 50) return;

    const dir = delta > 0 ? 1 : -1;
    const canGoNext = index < lastIndex;
    const canGoPrev = index > 0;

    // rolando pra baixo/direita
    if (dir > 0) {
      if (canGoNext) {
        e.preventDefault();
        e.stopPropagation();
        goTo(index + 1);
        return;
      }
      // 🔥 NOVO: no último slide, desbloqueia o FullpageScroller e deixa ele assumir
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
      return;
    }

    // rolando pra cima/esquerda
    if (dir < 0) {
      if (canGoPrev) {
        e.preventDefault();
        e.stopPropagation();
        goTo(index - 1);
        return;
      }
      // 🔥 NOVO: no primeiro slide, desbloqueia o FullpageScroller e deixa ele assumir
      window.dispatchEvent(new Event("fullpage:unblock-scroll"));
      return;
    }
  };

  // 🔥 NOVO: quando o índice muda, rebloqueia o scroll se não estiver nos extremos
  useEffect(() => {
    // Sempre bloqueia, exceto no mount (que já bloqueia no primeiro useEffect)
    window.dispatchEvent(new Event("fullpage:block-scroll"));
  }, [index]);

  const current = clients[index] ?? clients[0];

  const isFirstClientDescription = index === 0;
  const isGazin = current?.uid === "gazin";

  const isSecondClientDescription = index === 1;
  const isAngelus = current?.uid === "angelus";

  return (
    <div className="h-full w-full overflow-hidden" onWheel={handleWheel}>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current?.uid}
          className="h-full w-full"
          variants={slideVariants}
          custom={direction}
          initial="enter"
          animate="center"
          exit="exit"
        >
          <GridContainer
            rows={2}
            cols={12}
            textMiddle={false}
            coverType="image"
            cover={current?.coverImage}
            coverOpacity={1}
            animateCover={true}
            coverKey={current?.uid}
          >
            {/* título mantido ou ajustado, se quiser */}
            <GridItem rowStart={1} colStart={1} colSpan={2}>
              <div className="relative">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.h3
                    key={current?.uid}
                    variants={textVariants}
                    custom={direction}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="text-[clamp(3.75rem,8vw,10rem)] leading-[clamp(3.75rem,6.6vw,9rem)]"
                  >
                    {current?.title}
                  </motion.h3>
                </AnimatePresence>
              </div>
            </GridItem>

            <GridItem
              className="mb-[0.938rem] flex items-center justify-end
      col-start-10 row-start-1 col-span-10
      md:col-start-10
      lg:col-start-10 lg:col-span-8
      xl:col-start-9 xl:col-span-3 xl:justify-start"
            >
              <div className="relative">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.h3
                    key={current?.uid}
                    variants={textVariants}
                    custom={direction}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="text-[clamp(0.75rem,0.985vw,1.125rem)] leading-relaxed"
                  >
                    {current?.segment}
                  </motion.h3>
                </AnimatePresence>
              </div>
            </GridItem>

            <GridItem
              className="h-full flex items-center
      col-start-1 row-start-2 col-span-12
      md:col-start-1
      lg:col-start-2 lg:col-span-8
      xl:col-start-9 xl:col-span-3"
            >
              <div className="relative">
                <AnimatePresence mode="wait" custom={direction}>
                  {isFirstClientDescription && isGazin ? (
                    // 👇 Primeiro slide (Gazin): 9 linhas fixas
                    <motion.div
                      key={(current?.uid ?? "") + "-desc-gazin-9lines"}
                      variants={textVariants}
                      custom={direction}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="text-[clamp(0.75rem,0.985vw,1.125rem)] leading-relaxed mb-10"
                    >
                      <p className="m-0">
                        A Gazin enfrentava um problema crítico: carrinhos
                      </p>
                      <p className="m-0">
                        abandonados estavam custando milhões em receita
                      </p>
                      <p className="m-0">
                        perdida. Como uma das maiores redes varejistas do
                      </p>
                      <p className="m-0">
                        Brasil, a empresa precisava de uma solução que
                      </p>
                      <p className="m-0">
                        funcionasse na velocidade do varejo moderno. Em
                      </p>
                      <p className="m-0">
                        20 dias, implementamos uma jornada automatizada
                      </p>
                      <p className="m-0">
                        via WhatsApp integrada ao Salesforce Marketing
                      </p>
                      <p className="m-0">
                        Cloud que resultou em +23,7% de crescimento nas
                      </p>
                      <p className="m-0">vendas da Black Friday 2024.</p>
                    </motion.div>
                  ) : isSecondClientDescription && isAngelus ? (
                    <motion.div
                      key={(current?.uid ?? "") + "-desc-gazin-9lines"}
                      variants={textVariants}
                      custom={direction}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="text-[clamp(0.80rem,1vw,1.125rem)] leading-relaxed mb-10"
                    >
                      <p className="m-0">
                        O Grupo Angelus, referência em assistência familiar
                      </p>
                      <p className="m-0">
                        no Sul do Brasil, operava com dados fragmentados
                      </p>
                      <p className="m-0">
                        entre vendas e atendimento, impactando
                      </p>
                      <p className="m-0">
                        diretamente na tomada de decisões estratégicas e
                      </p>
                      <p className="m-0">
                        limitando o potencial do time comercial.
                      </p>
                      <p className="m-0">
                        Conduzimos um projeto de transformação digital
                      </p>
                      <p className="m-0">
                        que resultou em um aumento de 77% na
                      </p>
                      <p className="m-0">
                        produtividade dos consultores e na geração de
                      </p>
                      <p className="m-0">
                        inteligência estratégica em todo o ciclo
                      </p>
                      <p className="m-0">de relacionamento. </p>
                    </motion.div>
                  ) : (
                    // Demais itens: descrição normal
                    <motion.p
                      key={(current?.uid ?? "") + "-desc"}
                      variants={textVariants}
                      custom={direction}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="text-[clamp(0.80rem,1vw,1.125rem)] leading-relaxed mb-10"
                    >
                      {current?.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </GridItem>
          </GridContainer>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
