"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
import { useFooter } from "@/contexts/FooterContext";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import AnimatedSvgLogo from "../AnimatedSvgLogo";

interface FooterProps {
  showBackToTop?: boolean;
  fullWidth?: boolean;
}

export default function Footer({
  showBackToTop = false,
  fullWidth = false,
}: FooterProps) {
  const { setShowBackToTop } = useFooter();
  const footerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Se já estamos na página de contato, apenas atualiza o hash e dispara evento
    if (pathname === "/contato") {
      window.location.hash = "form";
      // Dispara evento customizado para a página detectar
      window.dispatchEvent(new CustomEvent("navigate-to-form"));
    } else {
      // Marca no sessionStorage que queremos ir para o form
      sessionStorage.setItem("scrollToForm", "true");
      // Navega para a página de contato
      router.push("/contato");
    }
  };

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

    if (footerRef.current) observer.observe(footerRef.current);

    return () => observer.disconnect();
  }, [showBackToTop, setShowBackToTop]);

  return (
    <div ref={footerRef}>
      <GridContainer rows={2} cols={12} fullWidth={fullWidth}>
        {/* Coluna esquerda */}
        <GridItem
          rowStart={1}
          colEnd={13}
          colStart={1}
          className="md:col-end-6! h-full flex items-center mt-12"
        >
          <div className="flex flex-col gap-2 items-start justify-center h-full">
            <h3 className="text-4xl md:text-[4.167vw] leading-[100%] xl:leading-lg-text md:pr-10">
              Let’s orchestrate
              <br /> the change together
            </h3>
            <div>
              <Link
                className="flex items-center gap-4 py-2 text-rp-text"
                href="/contato#form"
                onClick={handleContactClick}
              >
                let&apos;s get started
                <Image
                  src="/assets/icons/top-right-arrow.svg"
                  alt="Get Started"
                  width={12}
                  height={12}
                />
              </Link>
            </div>
          </div>
        </GridItem>

        {/* Menu - desktop */}
        <GridItem
          rowStart={1}
          colStart={9}
          colSpan={1}
          className="hidden md:flex h-full mb-[2.083vw]"
        >
          {/* Wrapper: altura total da row */}
          <div className="w-full h-full flex flex-col justify-end">
            {/* Container: da metade até o final */}
            <div className="h-[60%] flex flex-col justify-between text-rp-text leading-rp-text">
              {/* Items do topo */}
              <div className="flex flex-col" style={{ gap: '0.625vw' }}>
                <span className="uppercase">Menu</span>
                <ul className="flex flex-col" style={{ gap: '0.156vw' }}>
                  <li>
                    <Link
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="/"
                    >
                      home
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="/cases"
                    >
                      cases
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="/quem-somos"
                    >
                      quem somos
                    </Link>
                  </li>
                  {/* <li>
                    <a
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="/contato"
                    >
                      trabalhe conosco
                    </a>
                  </li> */}
                  <li>
                    <a
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="/contato"
                    >
                      contato
                    </a>
                  </li>
                </ul>
              </div>
              {/* Item do fundo */}
              <a
                className="hover:underline hover:text-basic-off-white transition-all duration-200 whitespace-nowrap"
                href="/Soteria - Política de Dados.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                política de privacidade
              </a>
            </div>
          </div>
        </GridItem>

        {/* Social - desktop */}
        <GridItem
          rowStart={1}
          colStart={11}
          colSpan={1}
          className="hidden md:flex h-full mb-[2.083vw]"
        >
          {/* Wrapper: altura total da row */}
          <div className="w-full h-full flex flex-col justify-end">
            {/* Container: da metade até o final */}
            <div className="h-[60%] flex flex-col justify-between text-rp-text leading-rp-text">
              {/* Items do topo */}
              <div className="flex flex-col" style={{ gap: '0.625vw' }}>
                <span className="uppercase">Social</span>
                <ul className="flex flex-col" style={{ gap: '0.156vw' }}>
                  <li>
                    <a
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="https://www.linkedin.com/company/soteriaconsulting/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      linkedin
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="https://www.instagram.com/soteria.consulting"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      instagram
                    </a>
                  </li>
                </ul>
              </div>
              {/* Item do fundo */}
              <span className="whitespace-nowrap">curitiba, brasil</span>
            </div>
          </div>
        </GridItem>

        {/* mobile */}
        <GridItem
          rowStart={2}
          colSpan={1}
          colStart={1}
          className="md:hidden flex items-start h-full w-screen mt-24 xl:col-start-9! max-h-[400px]"
        >
          <div className="flex gap-24 justify-start w-full max-h-[400px]">
            <div className="flex flex-col gap-6 text-rp-text leading-rp-text justify-between">
              <div className="flex flex-col gap-4">
                <span className="uppercase">Menu</span>
                <ul className="flex flex-col gap-0">
                  <li>
                    <Link
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="/"
                    >
                      home
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="/cases"
                    >
                      cases
                    </Link>
                  </li>
                  <li>
                    <a
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="/quem-somos"
                    >
                      quem somos
                    </a>
                  </li>
                  {/* <li>
                    <a
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="/contato"
                    >
                      trabalhe conosco
                    </a>
                  </li> */}
                  <li>
                    <a
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="/contato"
                    >
                      contato
                    </a>
                  </li>
                </ul>
              </div>
              <a
                className="hover:underline hover:text-basic-off-white transition-all duration-200 whitespace-nowrap"
                href="/Soteria - Política de Dados.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                política de privacidade
              </a>
            </div>
            <div className="flex flex-col gap-0 text-xs justify-between">
              <div className="flex flex-col gap-4">
                <span className="uppercase">Social</span>
                <ul className="flex flex-col gap-0">
                  <li>
                    <a
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="https://www.linkedin.com/company/soteriaconsulting/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      linkedin
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover:underline hover:text-basic-off-white transition-all duration-200"
                      href="https://www.instagram.com/soteria.consulting"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      instagram
                    </a>
                  </li>
                </ul>
              </div>
              <span>curitiba, brasil</span>
            </div>
          </div>
        </GridItem>

        {/* Logo/texto inferior */}
        <GridItem
          rowStart={2}
          colSpan={12}
          colStart={1}
          colEnd={12}
          className="relative pointer-events-none flex items-end justify-center self-end md:self-auto overflow-visible"
        >
          <AnimatedSvgLogo className="w-full relative mb-12" delay={1000} />
        </GridItem>
      </GridContainer>
    </div>
  );
}
