"use client";

import { createContext, ReactNode, useContext, useState } from "react";

interface FooterContextType {
  isFooterVisible: boolean;
  setIsFooterVisible: (visible: boolean) => void;
  showBackToTop: boolean;
  setShowBackToTop: (show: boolean) => void;
  scrollToTopHandler: (() => void) | null;
  setScrollToTopHandler: (handler: (() => void) | null) => void;
}

const FooterContext = createContext<FooterContextType | undefined>(undefined);

export function FooterProvider({ children }: { children: ReactNode }) {
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollToTopHandler, setScrollToTopHandler] = useState<(() => void) | null>(() => null);

  const updateScrollToTopHandler = (handler: (() => void) | null) => {
    setScrollToTopHandler(() => handler);
  };

  return (
    <FooterContext.Provider
      value={{
        isFooterVisible,
        setIsFooterVisible,
        showBackToTop,
        setShowBackToTop,
        scrollToTopHandler,
        setScrollToTopHandler: updateScrollToTopHandler,
      }}
    >
      {children}
    </FooterContext.Provider>
  );
}

export function useFooter() {
  const context = useContext(FooterContext);
  if (context === undefined) {
    throw new Error("useFooter must be used within a FooterProvider");
  }
  return context;
}
