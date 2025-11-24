"use client";

import { cubicBezier } from "framer-motion";
import { useEffect, useState } from "react";

import AnimatedMenu from "@/components/Menu";
import { useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";

import CasesShell from "@/components/CasesShell";

import Footer from "@/components/Footer";
import Clients from "@/components/HomeSections/Clients";
import Drivers from "@/components/HomeSections/Drivers";
import Hero from "@/components/HomeSections/Hero";
import ManifestSection from "@/components/HomeSections/ManifestSection";
import Services from "@/components/HomeSections/Services";
import Testimonials from "@/components/HomeSections/Testimonials";
import VideoSection from "@/components/HomeSections/Video";
import Section from "@/components/Section";

import Preloader from "@/components/HomePreloader";
import { MOCK_CLIENTS, MOCK_DRIVE } from "@/mock";

import ClientsHorizontal from "@/components/ClientsHorizontal";
import FullpageScroller from "@/components/FullpageScroller";
import Numbers from "@/components/Numbers";
import Circle from "@/components/HomeSections/Circle";

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

const containerStagger = {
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

const itemFadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { ease: easeExpo, duration: 0.75 },
  },
};

export default function Home() {
  const [active, setActive] = useState(0);
  const { setScrollToTopHandler } = useFooter();
  const [preloaderKey] = useState(() => Date.now());

  useEffect(() => {
    return () => setScrollToTopHandler(null);
  }, [setScrollToTopHandler]);

  const handleScrollToIndexReady = (scrollToIndex: (index: number) => void) => {
    setScrollToTopHandler(() => scrollToIndex(0));
  };

  return (
    <>
      <Preloader key={preloaderKey} />

      <MenuProvider>
        <AnimatedMenu />

        <main className="font-primary">
          <CasesShell activeIndex={0}>
            <FullpageScroller
              activeIndex={active}
              onIndexChange={setActive}
              onScrollToIndexReady={handleScrollToIndexReady}
            >
              {/* SLIDE 1 – HERO */}
              <Section variant="primary">
                <Hero />
              </Section>

              {/* SLIDE 2 – VÍDEO */}
              <VideoSection videoPath="https://prismic-videos.s3.us-east-2.amazonaws.com/Soteria+-+Video+Institucional+V1.mp4" />

              {/* SLIDE 3 – MANIFESTO */}
              <Section variant="secondary">
                <ManifestSection />
              </Section>

              {/* SLIDE 4 – Clientes */}
              <Section variant="secondary">
                <Clients />
              </Section>

              {/*
                SLIDE 5 – CLIENTES HORIZONTAL
                Agora este componente recebe as props automaticamente do FullpageScroller
              */}
              <Section variant="primary">
                <ClientsHorizontal
                  clients={MOCK_CLIENTS}
                  isActive={active === 4}
                />
              </Section>

              <Section variant="secondary">
                <Numbers
                  variant="primary"
                  titleGray
                  titleContent={{
                    title: "By the numbers",
                    colSpan: 8,
                    rowStart: 1,
                    colStart: 1,
                  }}
                  numbers={[
                    {
                      number: "+13",
                      description:
                        "bilhões de reais é o faturamento somado de nossos clientes",
                      colSpan: 2, // 👈 Aumentei para 2
                      rowStart: 2,
                      colStart: 2, // 👈 Mudei de 3 para 2
                      marginLeft: "ml-8",
                    },
                    {
                      number: "26",
                      description:
                        "é o número de estados em que nossos clientes estão presentes",
                      colSpan: 2, // 👈 Aumentei para 2
                      rowStart: 2,
                      colStart: 4, // 👈 Mudei de 5 para 4
                      marginLeft: "ml-2",
                    },
                    {
                      number: "+15",
                      description:
                        "bilhões de reais é o faturamento somado de nossos clientes",
                      colSpan: 2, // 👈 Aumentei para 2
                      rowStart: 2,
                      colStart: 6, // 👈 Mudei de 7 para 6
                      marginLeft: "ml-8",
                    },
                    {
                      number: "10",
                      description:
                        "é o nosso NPS (satisfação de nossos clientes)",
                      colSpan: 2, // 👈 Aumentei para 2
                      rowStart: 2,
                      colStart: 8, // 👈 Mudei de 9 para 8
                      marginLeft: "ml-7",
                    },
                  ]}
                />
              </Section>

              {/* SLIDE 6 – DRIVERS */}
              <Section variant="primary">
                <Drivers drives={MOCK_DRIVE} isActive={active === 6} />
              </Section>

              {/* SLIDE 7 – SERVIÇOS */}
              <Section variant="primary">
                <Services />
              </Section>

              <Section variant="secondary">
                <Circle />
              </Section>

              {/* SLIDE 8 – TESTEMUNHOS */}
              <Section variant="secondary">
                <Testimonials />
              </Section>

              {/* SLIDE 9 – FOOTER */}
              <Section as="footer" variant="secondary">
                <Footer showBackToTop={true} />
              </Section>
            </FullpageScroller>
          </CasesShell>
        </main>
      </MenuProvider>
    </>
  );
}
