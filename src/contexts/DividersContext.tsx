"use client";
import { createContext, ReactNode, useContext, useState } from "react";

type Variant = "primary" | "secondary";

interface DividersContextType {
  variant: Variant;
  setVariant: (variant: Variant) => void;
}

const DividersContext = createContext<DividersContextType | undefined>(
  undefined
);

export function DividersProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<Variant>("primary");

  return (
    <DividersContext.Provider value={{ variant, setVariant }}>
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
