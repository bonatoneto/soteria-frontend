"use client";

import InitialPreview from "@/components/About/Sections/Initial/InitialPreview";
import AnimatedMenu from "@/components/Menu";
import { MenuProvider } from "@/contexts/MenuContext";
import FullpageScroller from "@/components/FullpageScroller";
import CasesShell from "@/components/CasesShell";
import { useState } from "react";
import EspecialistPreview from "@/components/About/Sections/Especialists/EspecialistPreview";

import dynamic from "next/dynamic";
import MessagePreview from "@/components/About/Sections/Message/MessagePreview";
import OpacityTransitionPolygon from "@/components/About/Components/OpacityTransitionPolygon";
import TriangleStep from "@/components/About/Components/TriangleStep/TriangleStep";
import ServicesPreview from "@/components/About/Sections/Services/ServicesPreview";
import TechPreview from "@/components/About/Sections/Tech/TechPreview";
import Footer from "@/components/Footer";
import {
  ABOUT_INFORMATIONS,
  ESPECIALISTS,
  MESSAGE_INFORMATIONS,
  POLYGON_INFORMATIONS,
  SERVICE_INFORMATIONS,
  SERVICE_MORE_INFORMATIONS,
  TECH_INFORMATIONS,
} from "@/mock/about";

const OpacityTransitionEspecialists = dynamic(
  () => import("@/components/About/Components/OpacityTransitionEspecialists"),
  { ssr: false }
);

export default function AboutPage() {
  const [active, setActive] = useState(0);

  return (
    <MenuProvider>
      <AnimatedMenu />
      <CasesShell activeIndex={active} topLabel="vision" middleLabel="strategy" bottomLabel="future">
        <FullpageScroller onIndexChange={setActive}>
          <InitialPreview
            key={ABOUT_INFORMATIONS.uid}
            title={ABOUT_INFORMATIONS.title}
            text={ABOUT_INFORMATIONS.description}
            cover={ABOUT_INFORMATIONS.cover}
            uid={ABOUT_INFORMATIONS.uid}
          />
          <OpacityTransitionEspecialists>
            {ESPECIALISTS.map((especialist) => (
              <EspecialistPreview
                key={especialist.uid}
                title={especialist.title}
                text={especialist.description}
                cover={especialist.cover}
                uid={especialist.uid}
              />
            ))}
          </OpacityTransitionEspecialists>
          <MessagePreview
            key={MESSAGE_INFORMATIONS.uid}
            title={MESSAGE_INFORMATIONS.title}
            cover={MESSAGE_INFORMATIONS.cover}
            uid={MESSAGE_INFORMATIONS.uid}
            items={[
              {
                logo: MESSAGE_INFORMATIONS.logo_one,
                text: MESSAGE_INFORMATIONS.text_one,
              },
              {
                logo: MESSAGE_INFORMATIONS.logo_two,
                text: MESSAGE_INFORMATIONS.text_two,
              },
              {
                logo: MESSAGE_INFORMATIONS.logo_three,
                text: MESSAGE_INFORMATIONS.text_three,
              },
            ]}
          />
          <OpacityTransitionPolygon>
            <TriangleStep external={POLYGON_INFORMATIONS.external} labels={{}} />

            <TriangleStep
              external={POLYGON_INFORMATIONS.external}
              labels={{ top: "estratégia" }}
            />

            <TriangleStep
              external={POLYGON_INFORMATIONS.external}
              first={POLYGON_INFORMATIONS.first}
              labels={{ top: "estratégia", first: "pessoas" }}
            />

            <TriangleStep
              external={POLYGON_INFORMATIONS.external}
              first={POLYGON_INFORMATIONS.first}
              finally={POLYGON_INFORMATIONS.finally}
              labels={{ top: "estratégia", first: "pessoas", finally: "tech" }}
            />

            <TriangleStep
              external={POLYGON_INFORMATIONS.external}
              first={POLYGON_INFORMATIONS.first}
              finally={POLYGON_INFORMATIONS.finally}
              labels={{
                centerTop: "orquestração",
                centerBottom: "soteria",
              }}
            />
          </OpacityTransitionPolygon>
          <InitialPreview
            key={SERVICE_INFORMATIONS.uid}
            title={SERVICE_INFORMATIONS.title}
            text={SERVICE_INFORMATIONS.description}
            cover={SERVICE_INFORMATIONS.cover}
            uid={SERVICE_INFORMATIONS.uid}
          />
          <ServicesPreview
            key={SERVICE_MORE_INFORMATIONS.uid}
            uid={SERVICE_MORE_INFORMATIONS.uid}
            title={SERVICE_MORE_INFORMATIONS.title}
            sideImage={SERVICE_MORE_INFORMATIONS.cover}
            texts_one={[
              SERVICE_MORE_INFORMATIONS.text_one,
              SERVICE_MORE_INFORMATIONS.text_two,
              SERVICE_MORE_INFORMATIONS.text_three,
            ]}
            texts_two={[
              SERVICE_MORE_INFORMATIONS.text_four,
              SERVICE_MORE_INFORMATIONS.text_five,
              SERVICE_MORE_INFORMATIONS.text_six,
            ]}
            texts_three={[
              SERVICE_MORE_INFORMATIONS.text_seven,
              SERVICE_MORE_INFORMATIONS.text_eight,
              "",
            ]}
          />
          <TechPreview
            key={TECH_INFORMATIONS.uid}
            title={TECH_INFORMATIONS.title}
            uid={TECH_INFORMATIONS.uid}
          />

          <Footer />
        </FullpageScroller>
      </CasesShell>
    </MenuProvider>
  );
}
