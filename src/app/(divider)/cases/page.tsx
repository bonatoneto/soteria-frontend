"use client";

import CasePreview from "@/components/CasesPreview/CasePreview";
import Footer from "@/components/Footer";
import AnimatedMenu from "@/components/Menu";
import OpacityTransitionCases from "@/components/OpacityTransitionCases";
import Section from "@/components/Section";
import DividersLayout from "@/components/DividersLayout";
import { useDividers } from "@/contexts/DividersContext";
import { useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { CASES_PREVIEW, CASES } from "@/mock";
import { useCallback, useEffect, useRef, useState } from "react";

export default function CasesPage() {
  const [showFooter, setShowFooter] = useState(false);
  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { setLabels } = useDividers();

  // Atualiza os labels do DividersLayout baseado no case atual
  useEffect(() => {
    if (showFooter) {
      // Quando o footer está visível, usa labels padrão
      setLabels("orchestrating", "the transition", "to the future");
    } else {
      // Quando navegando pelos cases, usa categoria e índice
      const currentCase = CASES[currentCaseIndex];
      const category = currentCase?.category || "Area do Cliente";
      const indexLabel = `${String(currentCaseIndex + 1).padStart(2, '0')}/${String(CASES_PREVIEW.length).padStart(2, '0')}`;

      setLabels("case", category, indexLabel);
    }
  }, [setLabels, currentCaseIndex, showFooter]);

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
      <DividersLayout>
        <main>
          <CasesContent
            showFooter={showFooter}
            containerRef={containerRef}
            handleReachEnd={handleReachEnd}
            handleLeaveEnd={handleLeaveEnd}
            onIndexChange={setCurrentCaseIndex}
          />
        </main>
      </DividersLayout>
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

      // Aguarda 150ms para verificar se o scroll está estável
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
      style={{
        height: "100vh",
        width: "100%",
        overflowY: showFooter ? "auto" : "hidden",
        overflowX: "hidden",
        scrollSnapType: showFooter ? "y mandatory" : "none",
      }}
    >
      <div
        style={{
          height: "100vh",
          width: "100%",
          scrollSnapAlign: "start",
        }}
      >
        <OpacityTransitionCases
          onReachEnd={handleReachEnd}
          onLeaveEnd={handleLeaveEnd}
          onIndexChange={onIndexChange}
        >
          {CASES_PREVIEW.map((caseItem) => (
            <CasePreview
              key={caseItem.uid}
              title={caseItem.title}
              text={caseItem.description}
              cover={caseItem.cover}
              uid={caseItem.uid}
            />
          ))}
        </OpacityTransitionCases>
      </div>

      {showFooter && (
        <div
          style={{
            height: "100vh",
            width: "100%",
            position: "relative",
            scrollSnapAlign: "start",
          }}
        >
          <Section as="footer" variant="secondary" className="snap">
            <Footer />
          </Section>
        </div>
      )}
    </div>
  );
}
