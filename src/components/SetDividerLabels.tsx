"use client";

import { useDividers } from "@/contexts/DividersContext";
import { useEffect } from "react";

interface SetDividerLabelsProps {
  topLabel: string;
  middleLabel: string;
  bottomLabel: string;
}

export default function SetDividerLabels({
  topLabel,
  middleLabel,
  bottomLabel,
}: SetDividerLabelsProps) {
  const { setLabels } = useDividers();

  useEffect(() => {
    setLabels(topLabel, middleLabel, bottomLabel);
  }, [topLabel, middleLabel, bottomLabel, setLabels]);

  return null;
}
