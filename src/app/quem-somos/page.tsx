/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import EspecialistPreview from "@/components/About/Sections/Especialists/EspecialistPreview";
import InitialPreview from "@/components/About/Sections/Initial/InitialPreview";
import FullpageScroller from "@/components/FullpageScroller";
import HorizontalGrid from "@/components/HorizontalGrid";
import AnimatedMenu from "@/components/Menu";
import { FooterProvider, useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { useEffect, useRef, useState } from "react";

import OpacityTransitionPolygon from "@/components/About/Components/OpacityTransitionPolygon";
import TriangleStep from "@/components/About/Components/TriangleStep/TriangleStep";
// import Diagnostico from "@/components/About/Sections/Diagnostico";
// import Mensuracao from "@/components/About/Sections/Mensuracao";
import MessagePreview from "@/components/About/Sections/Message/MessagePreview";
import ServicesPreview from "@/components/About/Sections/Services/ServicesPreview";
import TechPreview from "@/components/About/Sections/Tech/TechPreview";
// import Transformacao from "@/components/About/Sections/Transformacao";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import { useIsMobile } from "@/hooks";
import {
  ABOUT_INFORMATIONS,
  ESPECIALISTS,
  SERVICE_INFORMATIONS,
  SERVICE_MORE_INFORMATIONS,
  TECH_INFORMATIONS,
} from "@/mock/about";
import dynamic from "next/dynamic";

const OpacityTransitionEspecialists = dynamic(
  () => import("@/components/About/Components/OpacityTransitionEspecialists"),
  { ssr: false }
);

function AboutPageContent() {
  const [active, setActive] = useState(0);
  const isMobile = useIsMobile();
  const { setShowBackToTop, setScrollToTopHandler } = useFooter();

  useEffect(() => {
    if (isMobile !== null) {
      setActive(0);
    }
  }, [isMobile]);

  // Callback para scroll to top usando FullpageScroller
  const scrollToTopRef = useRef<((index: number) => void) | null>(null);

  const handleScrollToIndexReady = (scrollToIndex: (index: number) => void) => {
    scrollToTopRef.current = scrollToIndex;
    setScrollToTopHandler(() => scrollToIndex(0));
  };

  const handleIndexChange = (index: number) => {
    setActive(index);
  };

  // Mostrar BackToTop apenas quando chegar no último slide (footer)
  const slidesArray = [
    <Section variant="primary" key={ABOUT_INFORMATIONS.uid}>
      <InitialPreview
        title={ABOUT_INFORMATIONS.title}
        text={ABOUT_INFORMATIONS.description}
        cover={ABOUT_INFORMATIONS.cover}
        uid={ABOUT_INFORMATIONS.uid}
      />
    </Section>,
    <Section variant="secondary" key="especialists">
      <OpacityTransitionEspecialists>
        {ESPECIALISTS.map((especialist) => (
          <EspecialistPreview
            key={especialist.uid}
            title={especialist.title}
            linkLinkedin={especialist.linkLinkedin}
            text={especialist.description}
            cover={especialist.cover}
            uid={especialist.uid}
          />
        ))}
      </OpacityTransitionEspecialists>
    </Section>,
    !isMobile && (
      <Section variant="secondary" key={SERVICE_INFORMATIONS.uid}>
        <InitialPreview
          title={SERVICE_INFORMATIONS.title}
          text={SERVICE_INFORMATIONS.description}
          cover={SERVICE_INFORMATIONS.cover}
          uid={SERVICE_INFORMATIONS.uid}
        />
      </Section>
    ),
    <OpacityTransitionPolygon key="polygon">
      <TriangleStep src="/assets/images/polygon-1.svg" />
      <TriangleStep src="/assets/images/polygon-2.svg" />
      <TriangleStep src="/assets/images/polygon-3.svg" />
      <TriangleStep src="/assets/images/polygon-4.svg" />
      <TriangleStep src="/assets/images/polygon-5.svg" />
    </OpacityTransitionPolygon>,
    // isMobile && (
    //   <Section variant="secondary" key={`${SERVICE_INFORMATIONS.uid}-1`}>
    //     <Diagnostico
    //       textOne={[
    //         SERVICE_MORE_INFORMATIONS.text_one,
    //         SERVICE_MORE_INFORMATIONS.text_two,
    //         SERVICE_MORE_INFORMATIONS.text_three,
    //       ]}
    //     />
    //   </Section>
    // ),
    // isMobile && (
    //   <Section variant="secondary" key={`${SERVICE_INFORMATIONS.uid}-2`}>
    //     <Transformacao
    //       textTwo={[
    //         SERVICE_MORE_INFORMATIONS.text_four,
    //         SERVICE_MORE_INFORMATIONS.text_five,
    //         SERVICE_MORE_INFORMATIONS.text_six,
    //       ]}
    //     />
    //   </Section>
    // ),
    // isMobile && (
    //   <Section variant="secondary" key={`${SERVICE_INFORMATIONS.uid}-3`}>
    //     <Mensuracao
    //       textThree={[
    //         SERVICE_MORE_INFORMATIONS.text_seven,
    //         SERVICE_MORE_INFORMATIONS.text_eight,
    //         "",
    //       ]}
    //     />
    //   </Section>
    // ),
    !isMobile && (
      <ServicesPreview
        key={SERVICE_MORE_INFORMATIONS.uid}
        uid={SERVICE_MORE_INFORMATIONS.uid}
        title={SERVICE_MORE_INFORMATIONS.title}
        categories={SERVICE_MORE_INFORMATIONS.categories}
      />
    ),
    isMobile && (
      <Section variant="secondary" key={SERVICE_INFORMATIONS.uid}>
        <InitialPreview
          title={SERVICE_INFORMATIONS.title}
          text={SERVICE_INFORMATIONS.description}
          cover={SERVICE_INFORMATIONS.cover}
          uid={SERVICE_INFORMATIONS.uid}
        />
      </Section>
    ),
    ...(isMobile
      ? SERVICE_MORE_INFORMATIONS.categories.map((category, idx) => (
          <Section
            variant="secondary"
            key={`${SERVICE_MORE_INFORMATIONS.uid}-${idx}`}
          >
            <MessagePreview
              uid={`${SERVICE_MORE_INFORMATIONS.uid}-${idx}`}
              categories={[category]}
            />
          </Section>
        ))
      : []),
    <TechPreview
      key={TECH_INFORMATIONS.uid}
      title={TECH_INFORMATIONS.title}
      uid={TECH_INFORMATIONS.uid}
      logos={[
        { src: "/assets/logos/clickup-logo.svg", alt: "ClickUp" },
        { src: "/assets/logos/copado-logo.svg", alt: "Copado" },
        { src: "/assets/logos/google-logo.svg", alt: "Google" },
        { src: "/assets/logos/microsoft-logo.svg", alt: "Microsoft" },
        { src: "/assets/logos/salesforce-logo.svg", alt: "Salesforce" },
      ]}
    />,
    <Section as="footer" key="footer" variant="secondary">
      <Footer />,
    </Section>,
  ].filter(Boolean);

  const slides = slidesArray;

  // Mostrar BackToTop quando chegar no último slide (footer)
  useEffect(() => {
    const isLastSlide = active === slides.length - 1;
    setShowBackToTop(isLastSlide);
  }, [active, slides.length, setShowBackToTop]);

  return (
    <MenuProvider>
      <AnimatedMenu />
      <HorizontalGrid
        activeIndex={active}
        topLabel="vision"
        middleLabel="strategy"
        bottomLabel="future"
      >
        <FullpageScroller
          onIndexChange={handleIndexChange}
          onScrollToIndexReady={handleScrollToIndexReady}
        >
          {slides}
        </FullpageScroller>
      </HorizontalGrid>
      <BackToTop />
    </MenuProvider>
  );
}

export default function AboutPage() {
  return (
    <FooterProvider>
      <AboutPageContent />
    </FooterProvider>
  );
}
