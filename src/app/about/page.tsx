/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import EspecialistPreview from "@/components/About/Sections/Especialists/EspecialistPreview";
import InitialPreview from "@/components/About/Sections/Initial/InitialPreview";
import CasesShell from "@/components/CasesShell";
import FullpageScroller from "@/components/FullpageScroller";
import AnimatedMenu from "@/components/Menu";
import { MenuProvider } from "@/contexts/MenuContext";
import { FooterProvider, useFooter } from "@/contexts/FooterContext";
import { useEffect, useRef, useState } from "react";

import Diagnostico from "@/components/About/Sections/Diagnostico";
import MessagePreview from "@/components/About/Sections/Message/MessagePreview";
import ServicesPreview from "@/components/About/Sections/Services/ServicesPreview";
import TechPreview from "@/components/About/Sections/Tech/TechPreview";
import Transformacao from "@/components/About/Sections/Transformacao";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import { useIsMobile } from "@/hooks";
import {
  ABOUT_INFORMATIONS,
  ESPECIALISTS,
  MESSAGE_INFORMATIONS,
  SERVICE_INFORMATIONS,
  SERVICE_MORE_INFORMATIONS,
  TECH_INFORMATIONS,
} from "@/mock/about";
import dynamic from "next/dynamic";
import Mensuracao from "@/components/About/Sections/Mensuracao";
import TriangleStep from "@/components/About/Components/TriangleStep/TriangleStep";
import OpacityTransitionPolygon from "@/components/About/Components/OpacityTransitionPolygon";
import BackToTop from "@/components/BackToTop";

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
    // <Section variant="secondary" key={MESSAGE_INFORMATIONS.uid}>
    //   <MessagePreview
    //     title={MESSAGE_INFORMATIONS.title}
    //     cover={MESSAGE_INFORMATIONS.cover}
    //     uid={MESSAGE_INFORMATIONS.uid}
    //     items={[
    //       {
    //         logo: MESSAGE_INFORMATIONS.logo_one,
    //         text: MESSAGE_INFORMATIONS.text_one,
    //       },
    //       {
    //         logo: MESSAGE_INFORMATIONS.logo_two,
    //         text: MESSAGE_INFORMATIONS.text_two,
    //       },
    //       {
    //         logo: MESSAGE_INFORMATIONS.logo_three,
    //         text: MESSAGE_INFORMATIONS.text_three,
    //       },
    //     ]}
    //   />
    // </Section>,
    <Section variant="secondary" key={SERVICE_INFORMATIONS.uid}>
      <InitialPreview
        title={SERVICE_INFORMATIONS.title}
        text={SERVICE_INFORMATIONS.description}
        cover={SERVICE_INFORMATIONS.cover}
        uid={SERVICE_INFORMATIONS.uid}
      />
    </Section>,
    <OpacityTransitionPolygon key="polygon">
      <TriangleStep src="/assets/images/polygon-1.svg" />
      <TriangleStep src="/assets/images/polygon-2.svg" />
      <TriangleStep src="/assets/images/polygon-3.svg" />
      <TriangleStep src="/assets/images/polygon-4.svg" />
      <TriangleStep src="/assets/images/polygon-5.svg" />
    </OpacityTransitionPolygon>,
    isMobile && (
      <Section variant="secondary" key={`${SERVICE_INFORMATIONS.uid}-1`}>
        <Diagnostico
          textOne={[
            SERVICE_MORE_INFORMATIONS.text_one,
            SERVICE_MORE_INFORMATIONS.text_two,
            SERVICE_MORE_INFORMATIONS.text_three,
          ]}
        />
      </Section>
    ),
    isMobile && (
      <Section variant="secondary" key={`${SERVICE_INFORMATIONS.uid}-2`}>
        <Transformacao
          textTwo={[
            SERVICE_MORE_INFORMATIONS.text_four,
            SERVICE_MORE_INFORMATIONS.text_five,
            SERVICE_MORE_INFORMATIONS.text_six,
          ]}
        />
      </Section>
    ),
    isMobile && (
      <Section variant="secondary" key={`${SERVICE_INFORMATIONS.uid}-3`}>
        <Mensuracao
          textThree={[
            SERVICE_MORE_INFORMATIONS.text_seven,
            SERVICE_MORE_INFORMATIONS.text_eight,
            "",
          ]}
        />
      </Section>
    ),
    !isMobile && (
      <ServicesPreview
        key={SERVICE_MORE_INFORMATIONS.uid}
        uid={SERVICE_MORE_INFORMATIONS.uid}
        title={SERVICE_MORE_INFORMATIONS.title}
        sideImage={SERVICE_MORE_INFORMATIONS.cover}
        texts_one={[
          SERVICE_MORE_INFORMATIONS.text_one,
          SERVICE_MORE_INFORMATIONS.text_two,
          SERVICE_MORE_INFORMATIONS.text_three,
        ]}
        texts_two={[
          SERVICE_MORE_INFORMATIONS.text_four,
          SERVICE_MORE_INFORMATIONS.text_five,
          SERVICE_MORE_INFORMATIONS.text_six,
        ]}
        texts_three={[
          SERVICE_MORE_INFORMATIONS.text_seven,
          SERVICE_MORE_INFORMATIONS.text_eight,
          SERVICE_MORE_INFORMATIONS.text_nine,
        ]}
        text_four={[
          SERVICE_MORE_INFORMATIONS.text_ten,
          SERVICE_MORE_INFORMATIONS.text_eleven,
          SERVICE_MORE_INFORMATIONS.text_twelve,
        ]}
        text_five={[
          SERVICE_MORE_INFORMATIONS.text_thirteen,
          SERVICE_MORE_INFORMATIONS.text_fourteen,
        ]}
      />
    ),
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
      <CasesShell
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
      </CasesShell>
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
