"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 bg-black z-9999 flex items-center justify-center overflow-hidden"
          initial={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{
            opacity: 0,
            scale: 0.96,
            filter: "blur(10px)",
            transition: {
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
        >
          <iframe
            src="https://lottie.host/embed/a197254e-8815-4f9c-8be1-a852d3f7f670/7gPjoTjCAn.lottie"
            width="1200"
            height="800"
            style={{ border: "none" }}
            suppressHydrationWarning
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
