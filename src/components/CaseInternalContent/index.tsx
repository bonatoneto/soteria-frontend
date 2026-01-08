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
import AnimatedIndex from "@/components/Numbers/AnimatedIndex";
import Section from "@/components/Section";
import { useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { useIsMobile } from "@/hooks";
import { BlocksContent } from "@strapi/blocks-react-renderer";
import { useEffect, useMemo, useState } from "react";

interface CaseSectionData {
  title: string;
  subtitle?: string;
  text?: string;
  richText?: BlocksContent;
  cover?: {
    url: string;
  } | null;
}

interface CaseData {
  name: string;
  invertBoxImages?: boolean;
  case: {
    name: string;
  };
  caseSection?: CaseSectionData[];
}

interface CaseInternalContentProps {
  caseData: CaseData;
  caseIndex: number;
  totalCases: number;
}

export default function CaseInternalContent({
  caseData,
  caseIndex,
  totalCases,
}: CaseInternalContentProps) {
  const { setShowBackToTop, setScrollToTopHandler } = useFooter();
  const [showFooter, setShowFooter] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const isMobile = useIsMobile();
  const aboutSection = caseData?.caseSection?.[0];
  const problemSection = caseData?.caseSection?.[1];
  const solutionSection = caseData?.caseSection?.[2];
  const resultSection = caseData?.caseSection?.[3];
  const keyMomentsSection = caseData?.caseSection?.[4];
  const invertBoxesImages = caseData?.invertBoxImages;

  const labels = useMemo(() => {
    if (showFooter) {
      return {
        topLabel: "think",
        middleLabel: "build",
        bottomLabel: "scale",
      };
    }
    return {
      topLabel: caseData?.name || "",
      middleLabel: caseData?.case?.name || "",
      bottomLabel:
        caseIndex >= 0 ? (
          <AnimatedIndex value={caseIndex + 1} total={totalCases} />
        ) : (
          ""
        ),
    };
  }, [showFooter, caseData?.name, caseData?.case?.name, caseIndex, totalCases]);

  const slidesLength = useMemo(() => isMobile ? 8 : 7, [isMobile]);

  useEffect(() => {
    setActiveIndex(0);
  }, [isMobile]);

  useEffect(() => {
    if (caseData && activeIndex >= slidesLength) {
      setActiveIndex(slidesLength - 1);
    }
  }, [isMobile, activeIndex, caseData, slidesLength]);

  useEffect(() => {
    setScrollToTopHandler(() => setActiveIndex(0));
    return () => setScrollToTopHandler(null);
  }, [setScrollToTopHandler]);

  const slides = useMemo(() => [
    <Section variant="secondary" key="about">
      {aboutSection && aboutSection.richText && (
        <AboutSection
          title={aboutSection.title}
          description={aboutSection.subtitle}
          whatWeDid={aboutSection.text}
          whatWeDidList={aboutSection.richText}
        />
      )}
    </Section>,
    isMobile && aboutSection && (
      <Section variant="secondary" key="whatwedid">
        <WhatWeDidSection
          whatWeDid={aboutSection.text}
          whatWeDidList={aboutSection.richText}
        />
      </Section>
    ),
    problemSection && problemSection.cover && (
    <Section variant="secondary" key="problem">
      <ProblemSection
        title={problemSection.title}
        text={problemSection.text}
        coverImage={problemSection.cover.url}
        invertBoxesImages={invertBoxesImages}
      />
    </Section>
    ),
    solutionSection && solutionSection.cover && (
      <Section variant="secondary" key="solution">
        <SolutionSection
          title={solutionSection.title}
          text={solutionSection.text}
          coverImage={solutionSection.cover.url}
          invertBoxesImages={invertBoxesImages}
        />
      </Section>
    ),
    resultSection && resultSection.cover && (
      <Section variant="secondary" key="result">
        <ResultSection
          title={resultSection.title}
          text={resultSection.text}
          coverImage={resultSection.cover.url}
        />
      </Section>
    ),
    // <Section variant="secondary" key="numbers">
    //   <NumbersCase
    //     variant="secondary"
    //     titleContent={{
    //       title: highlightsSection?.title,
    //       colSpan: 6,
    //       rowStart: 1,
    //       colStart: 1,
    //     }}
    //     numbers={[
    //       {
    //         number: highlightsSection?.numbers[0].value,
    //         description: highlightsSection?.numbers[0].label,
    //         colSpan: 2,
    //         rowStart: 2,
    //         colStart: 7,
    //         colEnd: 9,
    //       },
    //       {
    //         number: highlightsSection?.numbers[1].value,
    //         description: highlightsSection?.numbers[1].label,
    //         colSpan: 2,
    //         rowStart: 2,
    //         colStart: 9,
    //         colEnd: 11,
    //       },
    //       {
    //         number: highlightsSection?.numbers[2].value,
    //         description: highlightsSection?.numbers[2].label,
    //         colSpan: 2,
    //         rowStart: 2,
    //         colStart: 11,
    //         colEnd: 13,
    //       },
    //     ]}
    //     coverImage={{
    //       src: highlightsSection?.coverImage,
    //       alt: highlightsSection?.title,
    //       colSpan: 6,
    //       rowStart: 1,
    //       colStart: 7,
    //     }}
    //   />
    // </Section>,
    keyMomentsSection && keyMomentsSection.cover && (
      <Section variant="secondary" key="keymoments">
        <KeyMoments
          title={keyMomentsSection.title}
          text={keyMomentsSection.text}
          coverImage={keyMomentsSection.cover.url}
        />
      </Section>
    ),
    <Section as={"footer"} variant="secondary" key="footer">
      <Footer showBackToTop={false} />
    </Section>,
  ].filter(Boolean), [aboutSection, problemSection, solutionSection, resultSection, keyMomentsSection, isMobile, invertBoxesImages]);

  useEffect(() => {
    const isLastSlide = activeIndex === slidesLength - 1;
    setShowBackToTop(isLastSlide);
    setShowFooter(isLastSlide);
  }, [activeIndex, slidesLength, setShowBackToTop]);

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
