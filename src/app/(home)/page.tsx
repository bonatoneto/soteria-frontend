"use client";

import { useEffect, useState } from "react";

import AnimatedMenu from "@/components/Menu";
import { useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";

import Footer from "@/components/Footer";
import Drivers from "@/components/HomeSections/Drivers";
import Hero from "@/components/HomeSections/Hero";
import ManifestSection from "@/components/HomeSections/ManifestSection";
import Services from "@/components/HomeSections/Services";
import Testimonials from "@/components/HomeSections/Testimonials";
import VideoSection from "@/components/HomeSections/Video";
import Section from "@/components/Section";

import { MOCK_CLIENTS, MOCK_DRIVE } from "@/mock";

import ClientsHorizontal from "@/components/ClientsHorizontal";
import FullpageScroller from "@/components/FullpageScroller";
import Circle from "@/components/HomeSections/Circle";
import HomeTechPreview from "@/components/HomeSections/TechPreview/TechPreview";
import HorizontalGrid from "@/components/HorizontalGrid";
import Numbers from "@/components/Numbers";

// const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

// const containerStagger = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: {
//       ease: easeExpo,
//       duration: 1,
//       staggerChildren: 0.09,
//       delayChildren: 0.5,
//     },
//   },
// };

// const itemFadeUp = {
//   hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
//   show: {
//     opacity: 1,
//     y: 0,
//     filter: "blur(0px)",
//     transition: { ease: easeExpo, duration: 0.75 },
//   },
// };

export default function Home() {
  const [active, setActive] = useState(0);
  const { setScrollToTopHandler } = useFooter();
  // const [preloaderKey] = useState(() => Date.now());

  useEffect(() => {
    return () => setScrollToTopHandler(null);
  }, [setScrollToTopHandler]);

  const handleScrollToIndexReady = (scrollToIndex: (index: number) => void) => {
    setScrollToTopHandler(() => scrollToIndex(0));
  };

  return (
    <>
      {/* <Preloader /> */}

      <MenuProvider>
        <AnimatedMenu />

        <main className="font-primary">
          <h1 className="sr-only">
            Soteria - Transformação Digital: Conectamos estratégia, cultura e tecnologia para transformar empresas
          </h1>
          <HorizontalGrid
            activeIndex={active}
            isHidden={active === 1}
            topLabel="orchestrating"
            middleLabel="the transition"
            bottomLabel="to the future"
          >
            <FullpageScroller
              activeIndex={active}
              onIndexChange={setActive}
              onScrollToIndexReady={handleScrollToIndexReady}
            >
              <Section variant="primary">
                <Hero />
              </Section>

              <VideoSection videoPath="https://prismic-videos.s3.us-east-2.amazonaws.com/hls/soteria/Soteria_-_Video_Institucional_V2master.m3u8" />

              <Section variant="secondary">
                <ManifestSection />
              </Section>

              <Section variant="secondary">
                <HomeTechPreview
                  logos={[
                    {
                      src: "/assets/clients_logos/aliter.svg",
                      alt: "Cliente",
                    },
                    {
                      src: "/assets/clients_logos/grupo-angelus.svg",
                      alt: "Cliente",
                    },
                    {
                      src: "/assets/clients_logos/a-pet.svg",
                      alt: "Cliente",
                    },
                    {
                      src: "/assets/clients_logos/BM2.svg",
                      alt: "Cliente",
                    },
                    {
                      src: "/assets/clients_logos/campo.svg",
                      alt: "Cliente",
                    },
                    {
                      src: "/assets/clients_logos/china_gate.svg",
                      alt: "Cliente",
                    },
                    {
                      src: "/assets/clients_logos/fibra-fort.svg",
                      alt: "Cliente",
                    },
                    {
                      src: "/assets/clients_logos/gazin.svg",
                      alt: "Cliente",
                    },
                    {
                      src: "/assets/clients_logos/keune.svg",
                      alt: "Cliente",
                    },
                    {
                      src: "/assets/clients_logos/redebrasil.svg",
                      alt: "Cliente",
                    },
                    {
                      src: "/assets/clients_logos/reviver.svg",
                      alt: "Cliente",
                    },
                    {
                      src: "/assets/clients_logos/v4company.svg",
                      alt: "Cliente",
                    },
                  ]}
                  title="Clientes"
                  uid="clientes"
                />
              </Section>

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
                      number: "14",
                      description:
                        "bilhões de reais é o faturamento somado de nossos clientes",
                      colSpan: 2,
                      rowStart: 2,
                      colStart: 3,
                      // marginLeft: "ml-8",
                    },
                    {
                      number: "26",
                      description:
                        "é o número de estados em que nossos clientes estão presentes",
                      colSpan: 2,
                      rowStart: 2,
                      colStart: 5,
                      marginLeft: "mr-14",
                    },
                    {
                      number: "17",
                      description:
                        "setores atendidos, como financeiro, varejo, seguros e tecnologia",
                      colSpan: 2,
                      rowStart: 2,
                      colStart: 7,
                      marginLeft: "ml-8",
                    },
                    {
                      number: "10",
                      description:
                        "é o nosso NPS (satisfação de nossos clientes)",
                      colSpan: 2,
                      rowStart: 2,
                      colStart: 9,
                      marginLeft: "ml-7",
                    },
                  ]}
                  isActive={active === 5}
                />
              </Section>

              <Section variant="primary">
                <Drivers drives={MOCK_DRIVE} isActive={active === 6} />
              </Section>

              <Section variant="primary">
                <Services />
              </Section>

              <Section variant="secondary">
                <Circle
                  key={active === 8 ? "active" : "inactive"}
                  isActive={active === 8}
                />
              </Section>

              <Section variant="secondary">
                <Testimonials />
              </Section>

              <Section as="footer" variant="secondary">
                <Footer showBackToTop={true} />
              </Section>
            </FullpageScroller>
          </HorizontalGrid>
        </main>
      </MenuProvider>
    </>
  );
}
