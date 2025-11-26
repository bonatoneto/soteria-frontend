"use client";
import { createContext, ReactNode, useContext, useState } from "react";

type Variant = "primary" | "secondary";

interface DividersContextType {
  variant: Variant;
  setVariant: (variant: Variant) => void;
  topLabel: string;
  middleLabel: string;
  bottomLabel: string;
  setLabels: (top: string, middle: string, bottom: string) => void;
  hasPlayedIntro: boolean;
  setHasPlayedIntro: (value: boolean) => void;
}

const DividersContext = createContext<DividersContextType | undefined>(
  undefined
);

export function DividersProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<Variant>("primary");
  const [topLabel, setTopLabel] = useState("orchestrating");
  const [middleLabel, setMiddleLabel] = useState("the transition");
  const [bottomLabel, setBottomLabel] = useState("to the future");

  const [hasPlayedIntro, setHasPlayedIntro] = useState(false);

  const setLabels = (top: string, middle: string, bottom: string) => {
    setTopLabel(top);
    setMiddleLabel(middle);
    setBottomLabel(bottom);
  };

  return (
    <DividersContext.Provider
      value={{
        variant,
        setVariant,
        topLabel,
        middleLabel,
        bottomLabel,
        setLabels,
        hasPlayedIntro,
        setHasPlayedIntro,
      }}
    >
      {children}
    </DividersContext.Provider>
  );
}

export function useDividers() {
  const context = useContext(DividersContext);
  if (context === undefined) {
    throw new Error("useDividers must be used within a DividersProvider");
  }
  return context;
}
