"use client";

import { useState } from "react";
import { motion, cubicBezier } from "framer-motion";

import AnimatedMenu from "@/components/Menu";
import { MenuProvider } from "@/contexts/MenuContext";

import CasesShell from "@/components/CasesShell";
import FullpageScroller from "@/components/FullpageScroller";

import Section from "@/components/Section";
import Hero from "@/components/HomeSections/Hero";
import VideoSection from "@/components/HomeSections/Video";
import ManifestSection from "@/components/HomeSections/ManifestSection";
import Clients from "@/components/HomeSections/Clients";
import ClientApresentation from "@/components/HomeSections/ClientApresentation";
import Numbers from "@/components/Numbers";
import Drivers from "@/components/HomeSections/Drivers";
import Drive from "@/components/Drive";
import Services from "@/components/HomeSections/Services";
import Testimonials from "@/components/HomeSections/Testimonials";
import Footer from "@/components/Footer";

import { MOCK_CLIENTS, MOCK_DRIVE } from "@/mock";
import Preloader from "@/components/HomePreloader";
import ClientsHorizontal from "@/components/ClientsHorizontal";

// === mesmos easings usados no About ===
const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

const containerStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      ease: easeExpo,
      duration: 1,
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

const itemFadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { ease: easeExpo, duration: 0.75 },
  },
};

export default function Home() {
  const [active, setActive] = useState(0);

  return (
    <>
      <Preloader />

      <MenuProvider>
        <AnimatedMenu />

        <main className="font-primary">
          {/* Casca que desenha as linhas/labels como no About */}
          <CasesShell activeIndex={active}>
            {/* FullpageScroller controla o “slide” da Home */}
            <FullpageScroller onIndexChange={setActive}>
              {/* ========== SLIDE 1 – HERO ========== */}
              <Section variant="primary">
                <Hero />
              </Section>

              {/* ========== SLIDE 2 – VÍDEO ========== */}
              <VideoSection videoPath="/assets/video-testimonials.mp4" />

              {/* ========== SLIDE 3 – MANIFESTO ========== */}
              <Section variant="primary">
                <ManifestSection />
              </Section>

              {/* ========== SLIDE 4 – Clientes ========== */}
              <Section variant="primary">
                <Clients />
              </Section>

              {/* ========== SLIDE 4 – CLIENTES LOGOS / GRID ========== */}
              <Section variant="primary">
                <ClientsHorizontal clients={MOCK_CLIENTS} />
              </Section>

              {/* ========== SLIDE – DRIVERS ========== */}
              <Section variant="primary">
                <Drivers drives={MOCK_DRIVE} />
              </Section>

              {/* ========== SLIDE – SERVIÇOS ========== */}
              <Section variant="primary">
                <Services />
              </Section>

              {/* ========== SLIDE – TESTEMUNHOS ========== */}
              <Section variant="primary">
                <Testimonials />
              </Section>

              {/* ========== SLIDE – FOOTER ========== */}
              <Section as="footer" variant="secondary">
                <Footer showBackToTop={true} />
              </Section>
            </FullpageScroller>
          </CasesShell>
        </main>
      </MenuProvider>
    </>
  );
}
