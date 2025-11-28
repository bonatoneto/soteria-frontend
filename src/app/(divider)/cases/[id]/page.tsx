/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import AboutSection from "@/components/CaseSections/About";
import KeyMoments from "@/components/CaseSections/KeyMoments";
import ProblemSection from "@/components/CaseSections/Problem";
import ResultSection from "@/components/CaseSections/Result";
import SolutionSection from "@/components/CaseSections/Solution";
import WhatWeDidSection from "@/components/CaseSections/WhatWeDid";
import Footer from "@/components/Footer";
import FullpageScroller from "@/components/FullpageScroller";
import HorizontalGrid from "@/components/HorizontalGrid";
import AnimatedMenu from "@/components/Menu";
import NumbersCase from "@/components/NumbersCase";
import AnimatedIndex from "@/components/Numbers/AnimatedIndex";
import Section from "@/components/Section";
import { useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { useIsMobile } from "@/hooks";
import { CASES } from "@/mock";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function CasePage() {
  const { setShowBackToTop, setScrollToTopHandler } = useFooter();
  const [showFooter, setShowFooter] = useState(false);
  const params = useParams();
  const id = params.id as string;
  const [activeIndex, setActiveIndex] = useState(0);
  const isMobile = useIsMobile();
  const caseData = CASES.find((c) => c.uid === id);

  // Usa CASES para manter o índice consistente com a página de preview
  const caseIndex = CASES.findIndex((c) => c.uid === id);

  const getLabels = () => {
    if (showFooter) {
      return {
        topLabel: "think",
        middleLabel: "build",
        bottomLabel: "scale",
      };
    } else {
      return {
        topLabel: caseData?.about?.title || "",
        middleLabel: caseData?.category || "",
        bottomLabel:
          caseIndex >= 0 ? (
            <AnimatedIndex value={caseIndex + 1} total={CASES.length} />
          ) : (
            ""
          ),
      };
    }
  };

  const labels = getLabels();

  useEffect(() => {
    setActiveIndex(0);
  }, [isMobile]);

  useEffect(() => {
    if (caseData) {
      const slidesLength = isMobile ? 8 : 7;
      if (activeIndex >= slidesLength) {
        setActiveIndex(slidesLength - 1);
      }
    }
  }, [isMobile, activeIndex, caseData]);

  useEffect(() => {
    setScrollToTopHandler(() => setActiveIndex(0));
    return () => setScrollToTopHandler(null);
  }, [setScrollToTopHandler]);

  const aboutSection = caseData?.about;
  const problemSection = caseData?.problem;
  const solutionSection = caseData?.solution;
  const resultSection = caseData?.result;
  const highlightsSection = caseData?.highlights;
  const keyMomentsSection = caseData?.keyMoments;

  const slides = [
    <Section variant="secondary" key="about">
      <AboutSection
        title={aboutSection?.title || ""}
        description={aboutSection?.description || ""}
        whatWeDid={aboutSection?.whatWeDid || []}
      />
    </Section>,
    isMobile && (
      <Section variant="secondary" key="whatwedid">
        <WhatWeDidSection whatWeDid={aboutSection?.whatWeDid || []} />
      </Section>
    ),
    <Section variant="secondary" key="problem">
      <ProblemSection
        title={problemSection?.title || ""}
        text={problemSection?.text || ""}
        coverImage={problemSection?.coverImage || ""}
      />
    </Section>,
    <Section variant="secondary" key="solution">
      <SolutionSection
        title={solutionSection?.title || ""}
        text={solutionSection?.text || ""}
        coverImage={solutionSection?.coverImage || ""}
      />
    </Section>,
    <Section variant="secondary" key="result">
      <ResultSection
        title={resultSection?.title || ""}
        text={resultSection?.text || ""}
        coverImage={resultSection?.coverImage || ""}
      />
    </Section>,
    // <Section variant="secondary" key="numbers">
    //   <NumbersCase
    //     variant="secondary"
    //     titleContent={{
    //       title: highlightsSection?.title || "",
    //       colSpan: 6,
    //       rowStart: 1,
    //       colStart: 1,
    //     }}
    //     numbers={[
    //       {
    //         number: highlightsSection?.numbers[0].value || "",
    //         description: highlightsSection?.numbers[0].label || "",
    //         colSpan: 2,
    //         rowStart: 2,
    //         colStart: 7,
    //         colEnd: 9,
    //       },
    //       {
    //         number: highlightsSection?.numbers[1].value || "",
    //         description: highlightsSection?.numbers[1].label || "",
    //         colSpan: 2,
    //         rowStart: 2,
    //         colStart: 9,
    //         colEnd: 11,
    //       },
    //       {
    //         number: highlightsSection?.numbers[2].value || "",
    //         description: highlightsSection?.numbers[2].label || "",
    //         colSpan: 2,
    //         rowStart: 2,
    //         colStart: 11,
    //         colEnd: 13,
    //       },
    //     ]}
    //     coverImage={{
    //       src: highlightsSection?.coverImage || "",
    //       alt: highlightsSection?.title || "",
    //       colSpan: 6,
    //       rowStart: 1,
    //       colStart: 7,
    //     }}
    //   />
    // </Section>,
    <Section variant="secondary" key="keymoments">
      <KeyMoments
        title={keyMomentsSection?.title || ""}
        text={keyMomentsSection?.text || ""}
        coverImage={keyMomentsSection?.coverImage || ""}
      />
    </Section>,
    <Section as={"footer"} variant="secondary" key="footer">
      <Footer showBackToTop={false} />
    </Section>,
  ].filter(Boolean);

  useEffect(() => {
    const isLastSlide = activeIndex === slides.length - 1;
    setShowBackToTop(isLastSlide);
    setShowFooter(isLastSlide);
  }, [activeIndex, slides.length, setShowBackToTop]);

  return (
    <MenuProvider>
      <AnimatedMenu />
      <HorizontalGrid
        activeIndex={activeIndex}
        topLabel={labels.topLabel}
        middleLabel={labels.middleLabel}
        bottomLabel={labels.bottomLabel}
      >
        <FullpageScroller
          activeIndex={activeIndex}
          onIndexChange={setActiveIndex}
        >
          {slides}
        </FullpageScroller>
      </HorizontalGrid>
    </MenuProvider>
  );
}
