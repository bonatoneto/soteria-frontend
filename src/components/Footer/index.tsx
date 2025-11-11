<<<<<<< Updated upstream
"use client";

import { useFooter } from "@/contexts/FooterContext";
import Image from "next/image";
import { useEffect, useRef } from "react";
import GridContainer, { GridItem } from "../CasesPreview/GridContainer";
import AnimatedText from "./AnimatedText";

interface FooterProps {
  showBackToTop?: boolean;
}

export default function Footer({ showBackToTop = false }: FooterProps) {
  const { setShowBackToTop } = useFooter();
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showBackToTop) {
      setShowBackToTop(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setShowBackToTop(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, [showBackToTop, setShowBackToTop]);
=======
import Image from "next/image";
import GridContainer, { GridItem } from "../CasesPreview/GridContainer";
import SoteriaLogo from "../../../public/assets/logos/SoteriaLogo";
>>>>>>> Stashed changes

  return (
<<<<<<< Updated upstream
    <div ref={footerRef}>
      <GridContainer rows={2} cols={12}>
      <GridItem rowStart={1} colSpan={5} colStart={1}>
        <div>
          <h3 className="text-[5rem] leading-22">
            Let&apos;s orchestrate the change together
=======
    <GridContainer rows={2} cols={12}>
      {/* Coluna esquerda */}
      <GridItem rowStart={1} colSpan={5} colStart={1}>
        <div>
          <h3 className="mt-[5.185vh] text-[7.407vh] leading-[109%] text-[#737373]">
            Let’s orchestrate the change together
>>>>>>> Stashed changes
          </h3>
          <div>
            <a
              className="flex items-center gap-4 py-2 text-[1.852vh] text-[#737373]"
              href="#"
            >
              lets&apos;s get started
              <Image
                src="/assets/icons/top-right-arrow.svg"
                alt="Get Started"
                width={12}
                height={12}
              />
            </a>
          </div>
        </div>
      </GridItem>

      {/* Menu + Social alinhados na mesma linha */}
      <GridItem
        rowStart={1}
        colSpan={12}
        colStart={9}
        className="flex h-full items-end mb-6"
      >
        <div className="flex flex-row gap-[11.39vh] w-full text-[1.667vh] text-[#737373]">
          {/* Menu */}
          <div className="flex flex-col gap-6">
            <span className="uppercase">Menu</span>
            <div className="flex flex-col gap-2">
              <a
                className="hover:underline hover:text-basic-off-white transition-all duration-200"
                href="#"
              >
                cases
              </a>
              <a
                className="hover:underline hover:text-basic-off-white transition-all duration-200"
                href="#"
              >
                quem somos
              </a>
              <a
                className="hover:underline hover:text-basic-off-white transition-all duration-200"
                href="#"
              >
                trabalhe conosco
              </a>
              <a
                className="hover:underline hover:text-basic-off-white transition-all duration-200"
                href="#"
              >
                contato
              </a>
            </div>
            <a
              className="hover:underline hover:text-basic-off-white transition-all duration-200 mt-4"
              href="#"
            >
              política de privacidade
            </a>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-6">
            <span className="uppercase">Social</span>
            <div className="flex flex-col gap-2">
              <a
                className="hover:underline hover:text-basic-off-white transition-all duration-200"
                href="#"
              >
                linkedin
              </a>
              <a
                className="hover:underline hover:text-basic-off-white transition-all duration-200"
                href="#"
              >
                instagram
              </a>
            </div>
            <a
              className="hover:underline hover:text-basic-off-white transition-all duration-200 mt-4"
              href="#"
            >
              curitiba, brasil
            </a>
          </div>
<<<<<<< Updated upstream
          <span>curitiba, brasil</span>
=======
>>>>>>> Stashed changes
        </div>
      </GridItem>

      {/* Logo inferior */}
      <GridItem
        rowStart={2}
        colSpan={12}
        colStart={1}
        colEnd={12}
        className="relative right-5.5 pointer-events-none"
      >
<<<<<<< Updated upstream
        <AnimatedText
          text="soteria"
          className="text-[35rem] tracking-[16px] mb-11"
          delay={1500}
          staggerDelay={250}
        />
=======
        <SoteriaLogo className="w-[204.900vh]" />
>>>>>>> Stashed changes
      </GridItem>
    </GridContainer>
    </div>
  );
}
