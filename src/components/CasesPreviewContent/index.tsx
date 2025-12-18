"use client";

import CasePreview from "@/components/CasesPreview/CasePreview";
import Footer from "@/components/Footer";
import FullpageScroller from "@/components/FullpageScroller";
import HorizontalGrid from "@/components/HorizontalGrid";
import AnimatedMenu from "@/components/Menu";
import AnimatedIndex from "@/components/Numbers/AnimatedIndex";
import Section from "@/components/Section";
import { useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { useEffect, useState } from "react";

interface CaseOverviewCover {
  id: number;
  documentId: string;
  url: string;
  alternativeText?: string | null;
  name?: string;
  width?: number;
  height?: number;
}

interface CaseCategory {
  id: number;
  documentId: string;
  name: string;
}

interface CasePreviewData {
  id: number;
  documentId: string;
  uid: string;
  name: string;
  overview: string;
  overviewCover: CaseOverviewCover;
  case?: CaseCategory;
}

type CasesPageContentProps = {
  cases: CasePreviewData[];
};

export default function CasesPageContent({ cases }: CasesPageContentProps) {
  const [active, setActive] = useState(0);
  const { setShowBackToTop, setScrollToTopHandler, setIsFooterVisible } =
    useFooter();

  const totalSlides = cases.length + 1;
  const isFooter = active === totalSlides - 1;

  // Calcula os labels baseado no estado atual
  const getLabels = () => {
    if (isFooter) {
      return {
        topLabel: "think",
        middleLabel: "build",
        bottomLabel: "scale",
      };
    } else {
      const currentCase = cases[active];
      const category = currentCase?.case?.name || "";

      return {
        topLabel: "cases",
        middleLabel: category,
        bottomLabel: <AnimatedIndex value={active + 1} total={cases.length} />,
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

  useEffect(() => {
    const isLastSlide = active === totalSlides - 1;
    setShowBackToTop(isLastSlide);
    setIsFooterVisible(isLastSlide);
  }, [active, totalSlides, setShowBackToTop, setIsFooterVisible]);

  const slides = [
    ...cases.map((caseItem: CasePreviewData) => (
      <Section variant="primary" key={caseItem.uid}>
        <CasePreview
          title={caseItem.name}
          text={caseItem.overview}
          cover={caseItem.overviewCover.url}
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
      <h1 className="sr-only">Cases - Projetos de Transformação Digital</h1>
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
