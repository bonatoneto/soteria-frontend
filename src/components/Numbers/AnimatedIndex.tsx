"use client";

import { motion, AnimatePresence } from "framer-motion";

interface AnimatedIndexProps {
  value: number;
  total: number;
  className?: string;
}

export default function AnimatedIndex({
  value,
  total,
  className = "",
}: AnimatedIndexProps) {
  const formattedValue = String(value).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <span className={`flex items-center ${className} mt-2`}>
      <span className="relative inline-block overflow-hidden" >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            // initial={{ y: "100%", opacity: 0 }}
            // animate={{ y: 0, opacity: 1 }}
            // exit={{ y: "-100%", opacity: 0 }}
            // transition={{
            //   duration: 0.4,
            //   ease: [0.22, 1, 0.36, 1],
            // }}
            className="inline-block"
          >
            {formattedValue}
          </motion.span>
        </AnimatePresence>
      </span>
      <span>/</span>
      <span>{formattedTotal}</span>
    </span>
  );
}
