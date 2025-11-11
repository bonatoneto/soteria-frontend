"use client";

import CasePreview from "@/components/CasesPreview/CasePreview";
import Footer from "@/components/Footer";
import AnimatedMenu from "@/components/Menu";
import OpacityTransitionCases from "@/components/OpacityTransitionCases";
import Section from "@/components/Section";
import { useDividers } from "@/contexts/DividersContext";
import { useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { CASES_PREVIEW } from "@/mock";
import { useCallback, useEffect, useRef, useState } from "react";

export default function CasesPage() {
  const [showFooter, setShowFooter] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { setLabels } = useDividers();

  useEffect(() => {
    setLabels("case", "[Area do Cliente]", "01/10");
  }, [setLabels]);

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
      <main>
        <CasesContent
          showFooter={showFooter}
          containerRef={containerRef}
          handleReachEnd={handleReachEnd}
          handleLeaveEnd={handleLeaveEnd}
        />
      </main>
    </MenuProvider>
  );
}

function CasesContent({
  showFooter,
  containerRef,
  handleReachEnd,
  handleLeaveEnd,
}: {
  showFooter: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
  handleReachEnd: () => void;
  handleLeaveEnd: () => void;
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
        overflow: showFooter ? "auto" : "hidden",
        scrollSnapType: showFooter ? "y mandatory" : "none",
      }}
    >
      <div
        style={{
          height: "100vh",
          scrollSnapAlign: "start",
        }}
      >
        <OpacityTransitionCases
          onReachEnd={handleReachEnd}
          onLeaveEnd={handleLeaveEnd}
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
            scrollSnapAlign: "start",
          }}
        >
          <Section as="footer" variant="secondary">
            <Footer />
          </Section>
        </div>
      )}
    </div>
  );
}
