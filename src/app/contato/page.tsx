// app/(about)/page.tsx  (ou onde estiver sua AboutPage)
"use client";

import InitialPreview from "@/components/About/Sections/Initial/InitialPreview";
import AnimatedMenu from "@/components/Menu";
import { MenuProvider } from "@/contexts/MenuContext";
import FullpageScroller from "@/components/FullpageScroller";
import CasesShell from "@/components/CasesShell";
import { useFooter } from "@/contexts/FooterContext";
import { useState, useEffect, useRef } from "react";
import EspecialistPreview from "@/components/About/Sections/Especialists/EspecialistPreview";

import dynamic from "next/dynamic";
import MessagePreview from "@/components/About/Sections/Message/MessagePreview";
import OpacityTransitionPolygon from "@/components/About/Components/OpacityTransitionPolygon";
import TriangleStep from "@/components/About/Components/TriangleStep/TriangleStep";
import ServicesPreview from "@/components/About/Sections/Services/ServicesPreview";
import TechPreview from "@/components/About/Sections/Tech/TechPreview";
import Footer from "@/components/Footer";
import ContactUs from "@/components/Contact/InitialPreview";
import WorkWithUs from "@/components/Contact/WorkWithUs";
import BusinnessAnalyst from "@/components/Contact/BusinnessAnalyst";
import Section from "@/components/Section";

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
  title: "Serviços",
  description: `
  Nosso framework organizacional foi desenvolvido para
alinhar estratégia, processos e pessoas em torno de objetivos comuns, garantindo eficiência, inovação e crescimento sustentável. Ele se estrutura em quatro pilares principais:
  `,
  cover: "/assets/images/services-bg.png",
};

const serviceMoreInformations = {
  uid: "servicMoreInformations",
  title: "Serviços",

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

export default function ContactPage() {
  const [active, setActive] = useState(() => {
    // Detecta hash na URL e inicia na seção correta
    if (typeof window !== 'undefined' && window.location.hash === '#form') {
      return 1; // Index 1 é a seção do formulário
    }
    return 0;
  });
  const { setShowBackToTop, setScrollToTopHandler } = useFooter();
  const lastHashRef = useRef('');

  const totalSlides = 3; // InitialPreview, ContactUs, Footer

  // Monitora mudanças no hash para navegar para a seção correta
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#form') {
        setActive(1);
      } else if (window.location.hash === '') {
        setActive(0);
      }
    };

    const handleNavigateToForm = () => {
      setActive(1);
    };

    // Escuta mudanças no hash
    window.addEventListener('hashchange', handleHashChange);

    // Escuta evento customizado do Footer
    window.addEventListener('navigate-to-form', handleNavigateToForm);

    // Polling para detectar mudanças no hash (para quando Next.js Link não dispara hashchange)
    const interval = setInterval(() => {
      const currentHash = window.location.hash;
      if (currentHash !== lastHashRef.current) {
        lastHashRef.current = currentHash;
        if (currentHash === '#form') {
          setActive(1);
        } else if (currentHash === '') {
          setActive(0);
        }
      }
    }, 100);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('navigate-to-form', handleNavigateToForm);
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
      <AnimatedMenu />
      <CasesShell activeIndex={active} topLabel="challenge" middleLabel="solution" bottomLabel="revolution">
        <FullpageScroller activeIndex={active} onIndexChange={setActive}>
          <Section variant="primary">
            <InitialPreview
              key={initialContact.uid}
              title={initialContact.title}
              text={""}
              cover={initialContact.cover}
              uid={initialContact.uid}
            />
          </Section>
          <Section id="form" variant="secondary">
            <ContactUs
              key={contactUs.uid}
              title={contactUs.title}
              text={""}
              cover={contactUs.cover}
              uid={contactUs.uid}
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
      </CasesShell>
    </MenuProvider>
  );
}
