"use client";

import CasePreview from "@/components/CasesPreview/CasePreview";
import Footer from "@/components/Footer";
import HorizontalGrid from "@/components/HorizontalGrid";
import AnimatedMenu from "@/components/Menu";
import AnimatedIndex from "@/components/Numbers/AnimatedIndex";
import Section from "@/components/Section";
import FullpageScroller from "@/components/FullpageScroller";
import { FooterProvider, useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { CASES } from "@/mock";
import { useEffect, useState } from "react";

function CasesPageContent() {
  const [active, setActive] = useState(0);
  const { setShowBackToTop, setScrollToTopHandler } = useFooter();

  const totalSlides = CASES.length + 1; // cases + footer
  const isFooter = active === totalSlides - 1;

  // Calcula os labels baseado no estado atual
  const getLabels = () => {
    if (isFooter) {
      return {
        topLabel: "orchestrating",
        middleLabel: "the transition",
        bottomLabel: "to the future",
      };
    } else {
      const currentCase = CASES[active];
      const category = currentCase?.category || "Area do Cliente";

      return {
        topLabel: "cases",
        middleLabel: category,
        bottomLabel: (
          <AnimatedIndex
            value={active + 1}
            total={CASES.length}
          />
        ),
      };
    }
  };

  const labels = getLabels();

  const handleScrollToIndexReady = (scrollToIndex: (index: number) => void) => {
    setScrollToTopHandler(() => scrollToIndex(0));
  };

  const handleIndexChange = (index: number) => {
    setActive(index);
  };

  // Mostrar BackToTop quando chegar no último slide (footer)
  useEffect(() => {
    const isLastSlide = active === totalSlides - 1;
    setShowBackToTop(isLastSlide);
  }, [active, totalSlides, setShowBackToTop]);

  const slides = [
    ...CASES.map((caseItem) => (
      <Section variant="primary" key={caseItem.uid}>
        <CasePreview
          title={caseItem.title}
          text={caseItem.overviewText}
          cover={caseItem.cover}
          uid={caseItem.uid}
        />
      </Section>
    )),
    <Section as="footer" variant="secondary" key="footer">
      <Footer fullWidth={true} />
    </Section>,
  ];

  return (
    <MenuProvider>
      <AnimatedMenu />
      <HorizontalGrid
        activeIndex={active}
        topLabel={labels.topLabel}
        middleLabel={labels.middleLabel}
        bottomLabel={labels.bottomLabel}
        labelTransitionDelay={250}
      >
        <FullpageScroller
          onIndexChange={handleIndexChange}
          onScrollToIndexReady={handleScrollToIndexReady}
        >
          {slides}
        </FullpageScroller>
      </HorizontalGrid>
    </MenuProvider>
  );
}

export default function CasesPage() {
  return (
    <FooterProvider>
      <CasesPageContent />
    </FooterProvider>
  );
}
