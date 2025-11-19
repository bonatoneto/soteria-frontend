"use client";

import AboutSection from "@/components/CaseSections/About";
import KeyMoments from "@/components/CaseSections/KeyMoments";
import ProblemSection from "@/components/CaseSections/Problem";
import ResultSection from "@/components/CaseSections/Result";
import SolutionSection from "@/components/CaseSections/Solution";
import WhatWeDidSection from "@/components/CaseSections/WhatWeDid";
import CasesShell from "@/components/CasesShell";
import Footer from "@/components/Footer";
import FullpageScroller from "@/components/FullpageScroller";
import AnimatedMenu from "@/components/Menu";
import NumbersCase from "@/components/NumbersCase";
import Section from "@/components/Section";
import { useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { CASES } from "@/mock";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export default function CasePage() {
  const params = useParams();
  const id = params.id as string;
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollToIndexRef = useRef<((index: number) => void) | null>(null);
  const { setScrollToTopHandler, setShowBackToTop } = useFooter();

  const caseData = CASES.find((c) => c.uid === id);

  // Callback para receber a função scrollToIndex do FullpageScroller
  const handleScrollToIndexReady = useCallback((scrollToIndex: (index: number) => void) => {
    scrollToIndexRef.current = scrollToIndex;
  }, []);

  // Registra o handler para o BackToTop
  useEffect(() => {
    const handler = () => {
      if (scrollToIndexRef.current) {
        scrollToIndexRef.current(0);
      }
    };
    setScrollToTopHandler(handler);

    return () => {
      setScrollToTopHandler(null);
    };
  }, [setScrollToTopHandler]);

  // Mostra o botão BackToTop quando o usuário estiver no footer (último slide)
  useEffect(() => {
    const isLastSlide = activeIndex === 6; // Footer é o 7º slide (índice 6)
    setShowBackToTop(isLastSlide);
  }, [activeIndex, setShowBackToTop]);

  if (!caseData) {
    return <div>Case não encontrado</div>;
  }

  const aboutSection = caseData.about;
  const problemSection = caseData.problem;
  const solutionSection = caseData.solution;
  const resultSection = caseData.result;
  const highlightsSection = caseData.highlights;
  const keyMomentsSection = caseData.keyMoments;

  return (
    <MenuProvider>
      <AnimatedMenu />
      <CasesShell
        activeIndex={activeIndex}
        topLabel="think"
        middleLabel="build"
        bottomLabel="scale"
      >
        <FullpageScroller
          onIndexChange={setActiveIndex}
          onScrollToIndexReady={handleScrollToIndexReady}
        >
          <Section variant="secondary">
            <AboutSection
              title={aboutSection.title}
              description={aboutSection.description}
              whatWeDid={aboutSection.whatWeDid}
              // cover={aboutSection.cover}
            />
          </Section>
          <div className="block md:hidden">
            <Section variant="secondary" className="block md:hidden">
              <WhatWeDidSection whatWeDid={aboutSection.whatWeDid} />
            </Section>
          </div>
          <Section variant="primary">
            <ProblemSection
              title={problemSection.title}
              text={problemSection.text}
              coverImage={problemSection.coverImage}
            />
          </Section>
          <Section variant="secondary">
            <SolutionSection
              title={solutionSection.title}
              text={solutionSection.text}
              coverImage={solutionSection.coverImage}
            />
          </Section>
          <Section variant="primary">
            <ResultSection
              title={resultSection.title}
              text={resultSection.text}
              coverImage={resultSection.coverImage}
            />
          </Section>
          <Section variant="secondary">
            <NumbersCase
              variant="secondary"
              titleContent={{
                title: highlightsSection.title,
                colSpan: 6,
                rowStart: 1,
                colStart: 1,
              }}
              numbers={[
                {
                  number: highlightsSection.numbers[0].value,
                  description: highlightsSection.numbers[0].label,
                  colSpan: 2,
                  rowStart: 2,
                  colStart: 7,
                  colEnd: 9,
                },
                {
                  number: highlightsSection.numbers[1].value,
                  description: highlightsSection.numbers[1].label,
                  colSpan: 2,
                  rowStart: 2,
                  colStart: 9,
                  colEnd: 11,
                },
                {
                  number: highlightsSection.numbers[2].value,
                  description: highlightsSection.numbers[2].label,
                  colSpan: 2,
                  rowStart: 2,
                  colStart: 11,
                  colEnd: 13
                },
              ]}
              coverImage={{
                src: highlightsSection.coverImage,
                alt: highlightsSection.title,
                colSpan: 6,
                rowStart: 1,
                colStart: 7,
              }}
            />
          </Section>
          <Section variant="primary">
            <KeyMoments
              title={keyMomentsSection.title}
              text={keyMomentsSection.text}
              coverImage={keyMomentsSection.coverImage}
            />
          </Section>
          <Section as={"footer"} variant="secondary">
            <Footer showBackToTop={false} />
          </Section>
        </FullpageScroller>
      </CasesShell>
    </MenuProvider>
  );
}
