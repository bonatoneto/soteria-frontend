"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import GridContainer from "@/components/GridContainer";

export default function TechPreview({
  uid,
  title,
}: {
  uid: string;
  title: string;
}) {
  const logos = [
    { src: "/assets/logos/clickup-logo.webp", alt: "ClickUp" },
    { src: "/assets/logos/copado-logo.png", alt: "Copado" },
    { src: "/assets/logos/google-logo.png", alt: "Google" },
    { src: "/assets/logos/microsoft-logo.png", alt: "Microsoft" },
    { src: "/assets/logos/salesforce-logo.png", alt: "Salesforce" },
  ];

  const marqueeVariants = {
    animate: {
      x: ["0%", "-50%"],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop" as const,
          duration: 25,
          ease: "linear",
        },
      },
    },
  } satisfies Variants;

  return (
    <section id={uid} className="relative w-full h-[100dvh] flex items-center">
      <GridContainer cols={6} rows={2}>
        {/* título */}
        <h2 className="col-span-6 text-[clamp(3.75rem,7vw,10rem)] leading-[clamp(3.75rem,7vw,10rem)] text-[#737373] flex items-end">
          {title}
        </h2>

        {/* carrossel de logos */}
        <div className="pt-[17vh] px-[19.63vh] col-span-6 row-start-2 h-full grid grid-cols-1 md:grid-cols-3 gap-x-[15.926vh] gap-y-8 items-start overflow-hidden">
          <motion.div
            variants={marqueeVariants}
            animate="animate"
            className="flex gap-[12vh] min-w-[200%]"
          >
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="flex-shrink-0 flex items-center justify-center"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={180}
                  height={44}
                  className="h-auto w-auto max-h-[10vh] object-contain opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 ease-in-out"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </GridContainer>
    </section>
  );
}
