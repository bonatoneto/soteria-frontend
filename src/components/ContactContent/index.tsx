// app/(about)/page.tsx  (ou onde estiver sua AboutPage)
"use client";

import InitialPreview from "@/components/About/Sections/Initial/InitialPreview";
import FullpageScroller from "@/components/FullpageScroller";
import HorizontalGrid from "@/components/HorizontalGrid";
import AnimatedMenu from "@/components/Menu";
import { useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { useEffect, useRef, useState } from "react";

import ContactUs from "@/components/Contact/Form";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import dynamic from "next/dynamic";

const OpacityTransitionEspecialists = dynamic(
  () => import("@/components/About/Components/OpacityTransitionEspecialists"),
  { ssr: false }
);

const initialContact = {
  uid: "contact",
  title: "Contato",
  cover: "/assets/images/bg-contact.png",
};

const contactUs = {
  uid: "contactUs",
  title: "Fale conosco",
  description: "",
  cover: "",
};

const workWithUs = {
  uid: "workWithUs",
  title: "Trabalhe conosco",
  description: "",
  cover: "/assets/images/workWithUs.png",
};

const messageInformations = {
  uid: "message",
  title:
    "Em um mundo de rápidas mudanças, existimos como um ecossistema vivo que se adapta constantemente para reinventar negócios e transformar futuros em realidade. Para isso, contamos com uma rede especializada.",

  cover: "",

  logo_one: "/assets/logos/saad-logo.png",
  text_one:
    "A Saad é uma consultoria boutique de branding premiada internacionalmente especializada em construir e transformar o futuro dos negócios.Atuando desde 2011, combina estratégia de negócios, branding, design e experiências para criar marcas distintivas preparadas para prosperar em cenários complexos, de incerteza e em constante mudança.",
  logo_two: "/assets/logos/dheo-logo.png",
  text_two:
    "A Dheo é uma consultoria de cultura organizacional fundada em 2011 e especializada em diagnosticar, desenhar e implementar culturas empresariais alinhadas aos objetivos estratégicos das organizações. Com métodos como pesquisa cultural, observação etnográfica e entrevistas em profundidade, promove projetos de transformação, criando culturas únicas que se tornam diferencial competitivo.",
  logo_three: "/assets/logos/ferreri-logo.png",
  text_three:
    "A Ferreri é uma software factory fundada em 2015 especializada no desenvolvimento de soluções digitais altamente personalizadas. Com um modelo de trabalho que foca no conhecimento do usuário e na proximidade com o cliente, a Ferreri garante personalização e alta qualidade em cada projeto, atuando desde a concepção até a entrega de produtos digitais robustos e eficientes. ",
};

const polygonInformations = {
  external: "/assets/images/polygon-1.png",
  first: "/assets/images/polygon-2.png",
  finally: "/assets/images/polygon-3.png",
};

const serviceInformations = {
  uid: "services",
  title: "Soluções",
  description: `
  Nosso framework organizacional foi desenvolvido para
alinhar estratégia, processos e pessoas em torno de objetivos comuns, garantindo eficiência, inovação e crescimento sustentável. Ele se estrutura em quatro pilares principais:
  `,
  cover: "/assets/images/services-bg.png",
};

const serviceMoreInformations = {
  uid: "servicMoreInformations",
  title: "Soluções",

  cover: "/assets/images/hands-image.png",

  text_one: "diagnóstico",
  text_two:
    "Customer-Company Relationship Mapping Anecdote Circles Business Model Fit Analysis Future Backwards Customer Journey Mapping Service Blueprint",
  text_three:
    "Ritual Dissent Jobs to be Done Analysis Relationship Friction Index Safe-To-Fail Probes Index Strateegia – Estrutura de Colaboração Estratégica",

  text_four: "Transformação",
  text_five:
    "Solution Roadmap Four Points Contextual Method Impact Mapping Pre-mortem Analysis Planejamento Estratégico Design Organizacional",
  text_six:
    "Cultura Organizacional Gestão de Execução do Planejamento Tecnologia – Arquitetura",

  text_seven: "mensuração",
  text_eight: "Customer Feedback Loop MassSense North Star Metric",
};

const techInformations = {
  uid: "tech",
  title: "Tecnologias",
};

interface HorizontalGridData {
  top: string;
  middle: string;
  bottom: string;
}

interface SectionData {
  title: string;
  cover: {
    url: string;
  };
  uid: string;
}

interface ContactUsSectionData {
  title: string;
  privacyPolicyText: string;
  privacyPolicyFileText: string;
  privacyPolicyFile?: {
    url: string;
  };
}

interface ContactContentData {
  horizontalGrid?: HorizontalGridData;
  sections?: SectionData[];
  contactUs?: ContactUsSectionData;
}

interface ContactContentProps {
  contactData: ContactContentData;
}

export default function ContactContent({ contactData }: ContactContentProps) {
  const { setShowBackToTop, setScrollToTopHandler } = useFooter();
  const lastHashRef = useRef("");
  const [active, setActive] = useState(() => {
    // Detecta se veio de outra página querendo ir para o form
    if (typeof window !== "undefined") {
      const shouldScrollToForm = sessionStorage.getItem("scrollToForm");
      if (shouldScrollToForm === "true") {
        sessionStorage.removeItem("scrollToForm");
        return 1;
      }
      // Detecta hash na URL e inicia na seção correta
      if (window.location.hash === "#form") {
        return 1;
      }
    }
    return 0;
  });
  const totalSlides = 3; // InitialPreview, ContactUs, Footer
  const horizontalGrid = contactData.horizontalGrid;
  const heroSection = contactData?.sections?.[0];
  const contactUsSection = contactData?.contactUs;

  // Monitora mudanças no hash para navegar para a seção correta
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#form") {
        setActive(1);
      } else if (window.location.hash === "") {
        setActive(0);
      }
    };

    const handleNavigateToForm = () => {
      setActive(1);
    };

    // Escuta mudanças no hash
    window.addEventListener("hashchange", handleHashChange);

    // Escuta evento customizado do Footer
    window.addEventListener("navigate-to-form", handleNavigateToForm);

    // Polling para detectar mudanças no hash (para quando Next.js Link não dispara hashchange)
    const interval = setInterval(() => {
      const currentHash = window.location.hash;
      if (currentHash !== lastHashRef.current) {
        lastHashRef.current = currentHash;
        if (currentHash === "#form") {
          setActive(1);
        } else if (currentHash === "") {
          setActive(0);
        }
      }
    }, 100);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("navigate-to-form", handleNavigateToForm);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    setScrollToTopHandler(() => setActive(0));
    return () => setScrollToTopHandler(null);
  }, [setScrollToTopHandler]);

  useEffect(() => {
    const isLastSlide = active === totalSlides - 1;
    setShowBackToTop(isLastSlide);
  }, [active, setShowBackToTop]);

  return (
    <MenuProvider>
      <h1 className="sr-only">Contato - Soteria Consultoria</h1>
      <AnimatedMenu />
      <HorizontalGrid
        activeIndex={active}
        topLabel={horizontalGrid?.top}
        middleLabel={horizontalGrid?.middle}
        bottomLabel={horizontalGrid?.bottom}
      >
        <FullpageScroller activeIndex={active} onIndexChange={setActive}>
          <Section variant="primary">
            <InitialPreview
              key={heroSection?.uid}
              title={heroSection?.title}
              cover={heroSection?.cover.url}
              uid={heroSection?.uid}
            />
          </Section>
          <Section id="form" variant="secondary">
            <ContactUs
              title={contactUsSection?.title}
              privacyPolicyText={contactUsSection?.privacyPolicyText}
              privacyPolicyFileText={contactUsSection?.privacyPolicyFileText}
              privacyPolicyFile={contactUsSection?.privacyPolicyFile}
            />
          </Section>
          {/*
          <WorkWithUs
            key={workWithUs.uid}
            title={workWithUs.title}
            text={""}
            cover={workWithUs.cover}
            uid={workWithUs.uid}
          />

          <BusinnessAnalyst /> */}

          <Section variant="secondary" as="footer">
            <Footer />
          </Section>
        </FullpageScroller>
      </HorizontalGrid>
    </MenuProvider>
  );
}
