"use client";

import { createContext, ReactNode, useContext, useState } from "react";

interface FooterContextType {
  isFooterVisible: boolean;
  setIsFooterVisible: (visible: boolean) => void;
  showBackToTop: boolean;
  setShowBackToTop: (show: boolean) => void;
}

const FooterContext = createContext<FooterContextType | undefined>(undefined);

export function FooterProvider({ children }: { children: ReactNode }) {
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  return (
    <FooterContext.Provider
      value={{
        isFooterVisible,
        setIsFooterVisible,
        showBackToTop,
        setShowBackToTop,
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
