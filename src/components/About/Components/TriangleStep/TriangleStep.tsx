"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type TriangleStepProps = {
  src: string;
};

const easeExpo = [0.22, 1, 0.36, 1] as const;

export default function TriangleStep({ src }: TriangleStepProps) {
  return (
    <div className="absolute inset-0 top-1 md:top-3 flex items-center justify-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: easeExpo }}
        className="relative h-[85vh] max-w-full scale-90 md:scale-100"
      >
        <Image
          src={src}
          alt="triangle"
          width={0}
          height={0}
          sizes="100vw"
          className="object-contain md:object-cover w-full h-full"
          priority
        />
      </motion.div>
    </div>
  );
}
