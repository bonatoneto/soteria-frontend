"use client";

import CasePreview from "@/components/CasesPreview/CasePreview";
import Footer from "@/components/Footer";
import HorizontalGrid from "@/components/HorizontalGrid";
import AnimatedMenu from "@/components/Menu";
import AnimatedIndex from "@/components/Numbers/AnimatedIndex";
import OpacityTransitionCases from "@/components/OpacityTransitionCases";
import Section from "@/components/Section";
import { useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { CASES } from "@/mock";
import { useCallback, useEffect, useRef, useState } from "react";

export default function CasesPage() {
  const [showFooter, setShowFooter] = useState(false);
  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Calcula os labels baseado no estado atual
  const getLabels = () => {
    if (showFooter) {
      return {
        topLabel: "orchestrating",
        middleLabel: "the transition",
        bottomLabel: "to the future",
      };
    } else {
      const currentCase = CASES[currentCaseIndex];
      const category = currentCase?.category || "Area do Cliente";

      return {
        topLabel: "cases",
        middleLabel: category,
        bottomLabel: (
          <AnimatedIndex
            value={currentCaseIndex + 1}
            total={CASES.length}
          />
        ),
      };
    }
  };

  const labels = getLabels();

  const handleReachEnd = useCallback(() => {
    setShowFooter(true);
    setTimeout(() => {
      if (containerRef.current) {
        containerRef.current.scrollTo({
          top: window.innerHeight,
          behavior: "smooth",
        });
      }
    }, 100);
  }, []);

  const handleLeaveEnd = useCallback(() => {
    setShowFooter(false);
  }, []);

  return (
    <MenuProvider>
      <AnimatedMenu />
      <HorizontalGrid
        activeIndex={currentCaseIndex}
        topLabel={labels.topLabel}
        middleLabel={labels.middleLabel}
        bottomLabel={labels.bottomLabel}
        labelTransitionDelay={250}
      >
        <main className="fixed inset-0 w-screen h-dvh m-0 p-0">
          <CasesContent
            showFooter={showFooter}
            containerRef={containerRef}
            handleReachEnd={handleReachEnd}
            handleLeaveEnd={handleLeaveEnd}
            onIndexChange={setCurrentCaseIndex}
          />
        </main>
      </HorizontalGrid>
    </MenuProvider>
  );
}

function CasesContent({
  showFooter,
  containerRef,
  handleReachEnd,
  handleLeaveEnd,
  onIndexChange,
}: {
  showFooter: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
  handleReachEnd: () => void;
  handleLeaveEnd: () => void;
  onIndexChange: (index: number) => void;
}) {
  const { setIsFooterVisible } = useFooter();

  // Atualiza o contexto sempre que showFooter mudar
  useEffect(() => {
    setIsFooterVisible(showFooter);
  }, [showFooter, setIsFooterVisible]);

  // Detecta quando o usuário faz scroll do footer de volta para os cases
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;

      clearTimeout(scrollTimeout);

      // Aguarda 150ms para verificar se o scroll está estável e evitar múltiplos triggers
      scrollTimeout = setTimeout(() => {
        if (showFooter && scrollTop < 100) {
          handleLeaveEnd();
        }
      }, 150);
    };

    container.addEventListener("scroll", handleScroll);
    return () => {
      container.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [showFooter, containerRef, handleLeaveEnd]);

  return (
    <div
      ref={containerRef}
      className="p-0! m-0!"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
        overflowY: showFooter ? "auto" : "hidden",
        overflowX: "hidden",
        scrollSnapType: showFooter ? "y mandatory" : "none",
        boxSizing: "border-box",
      }}
    >
      <Section
        variant="primary"
        className="snap"
        style={{
          height: "100vh",
          width: "100%",
          scrollSnapAlign: "start",
          padding: 0,
          margin: 0,
        }}
      >
        <OpacityTransitionCases
          onReachEnd={handleReachEnd}
          onLeaveEnd={handleLeaveEnd}
          onIndexChange={onIndexChange}
        >
          {CASES.map((caseItem) => (
            <CasePreview
              key={caseItem.uid}
              title={caseItem.title}
              text={caseItem.overviewText}
              cover={caseItem.cover}
              uid={caseItem.uid}
            />
          ))}
        </OpacityTransitionCases>
      </Section>

      {showFooter && (
        <div
          style={{
            height: "100vh",
            width: "100%",
            position: "relative",
            scrollSnapAlign: "start",
            padding: 0,
            margin: 0,
          }}
        >
          <Section as="footer" variant="secondary" className="snap">
            <Footer fullWidth={true} />
          </Section>
        </div>
      )}
    </div>
  );
}
