// app/(about)/page.tsx  (ou onde estiver sua AboutPage)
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

const OpacityTransitionEspecialists = dynamic(
  () => import("@/components/About/Components/OpacityTransitionEspecialists"),
  { ssr: false }
);

const aboutInformations = {
  uid: "gazin",
  title: "Quem somos",
  description: `
    Somos ex-executivos que lideraram transformações em empresas dos mais variados tamanhos e setores.

    Já estivemos na cadeira do cliente. Já sentimos a pressão de transformar culturas inteiras, de integrar sistemas complexos, de entregar resultados impossíveis em prazos críticos. 

    Já participamos de todas as fases empresariais, desde inícios de operação e turnarounds até M&A e liquidação.

    Essa bagagem nos dá algo que nenhum framework pode ensinar: a capacidade de enxergar além dos sinais e identificar as causas reais que impedem sua empresa de evoluir.
  `,
  cover: "/assets/images/bg-drivers.png",
};

const Especialists = [
  {
    uid: "mauricio_bernardes",
    title: "Maurício Bernardes",
    description: `
Arquiteto de transformações empresariais com mais de 25 anos de experiência executiva, navega com precisão na interseção entre estratégia e execução. 
Como sócio-fundador e CEO da Soteria, lidera iniciativas de reestruturação organizacional e profissionalização de empresas familiares, transformando ambiguidades em planos de ação concretos.
Sua abordagem combina visão sistêmica e execução disciplinada, gerando resultados tangíveis em setores como seguros, saúde, varejo e serviços financeiros. 
Conselheiro direto de CEOs e acionistas, é reconhecido por sua capacidade de alinhar objetivos de longo prazo com entregas consistentes, sempre priorizando pessoas e cultura organizacional.
Com formação internacional em Liberal Studies pela Bethel University (EUA) — com ênfase em filosofia, psicologia, antropologia, ciências políticas e economia — e mestrado pela mesma instituição, 
complementa sua expertise com formações em áreas técnicas de governança e planejamento estratégico. 
Seu principal compromisso está em criar valor real e sustentável para os negócios, conduzindo-os através de momentos críticos com clareza, estrutura, propósito e foco em resultados.
`,
    cover: "/assets/images/mauricio.png",
  },
  {
    uid: "andre_aguiar",
    title: "André Aguiar",
    description: `
CTO e sócio-fundador da Soteria, é especializado na transformação de complexidades tecnológicas em vantagens competitivas tangíveis.
Com mais de 20 anos de experiência executiva, lidera transformações digitais que conectam estratégia empresarial e excelência técnica, convertendo desafios em resultados mensuráveis.

Executivo com profunda visão de tecnologia aplicada a negócios, prioriza o valor ao cliente e o impacto econômico, garantindo soluções robustas e escaláveis que impulsionam o crescimento dos clientes 
e alinha retorno sobre investimento e aderência operacional em cada projeto. 
É especialista em ambientes tecnológicos complexos, integrando múltiplas soluções por meio de uma visão sistêmica.

Conselheiro de CEOs e CTOs, é reconhecido por alinhar roadmaps com objetivos estratégicos. 
Sua abordagem combina domínio e certificações em metodologias avançadas de Salesforce, Inteligência Artificial (IA) e Big Data, 
traduzindo inovação em valor concreto por meio de jornadas digitais focadas em resultados mensuráveis.
`,
    cover: "/assets/images/andre.png",
  },
  {
    uid: "max_vasconcelos",
    title: "Max Vasconcelos",
    description: `
Diretor de Projetos e sócio-fundador da Soteria, transforma complexidade em resultados através de sua expertise em gestão estratégica de projetos. 
Com mais de 9 anos de experiência, estabeleceu-se como especialista na implementação de gestão de projetos (PMO) e processos (BPMO) que impulsionam transformações organizacionais.

Sua trajetória abrange empresas renomadas de diversos setores como financeiro, tecnologia, saúde e seguros, 
onde desenvolveu a capacidade de liderar equipes multidisciplinares e entregar projetos complexos com excelência operacional. 
Na Soteria, orquestra cronogramas e relacionamentos com clientes, garantindo que cada entrega atenda às expectativas mais exigentes.

Domina metodologias como OKRs e Balanced Scorecard, aplicando-as com precisão para criar soluções de alto impacto. 
Seu foco está em traduzir estratégias em ações concretas, estabelecendo estruturas que permitem às empresas alcançarem resultados significativos e mensuráveis.
`,
    cover: "/assets/images/max.png",
  },
];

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

export default function AboutPage() {
  const [active, setActive] = useState(0);

  return (
    <MenuProvider>
      <AnimatedMenu />
      <CasesShell activeIndex={active}>
        <FullpageScroller onIndexChange={setActive}>
          <InitialPreview
            key={aboutInformations.uid}
            title={aboutInformations.title}
            text={aboutInformations.description}
            cover={aboutInformations.cover}
            uid={aboutInformations.uid}
          />
          <OpacityTransitionEspecialists>
            {Especialists.map((especialist) => (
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
            key={messageInformations.uid}
            title={messageInformations.title}
            cover={messageInformations.cover}
            uid={messageInformations.uid}
            items={[
              {
                logo: messageInformations.logo_one,
                text: messageInformations.text_one,
              },
              {
                logo: messageInformations.logo_two,
                text: messageInformations.text_two,
              },
              {
                logo: messageInformations.logo_three,
                text: messageInformations.text_three,
              },
            ]}
          />
          <OpacityTransitionPolygon>
            {/* 1) “estratégia” no topo */}

            <TriangleStep external={polygonInformations.external} labels={{}} />

            <TriangleStep
              external={polygonInformations.external}
              labels={{ top: "estratégia" }}
            />

            {/* 2) entra first + “pessoas” */}
            <TriangleStep
              external={polygonInformations.external}
              first={polygonInformations.first}
              labels={{ top: "estratégia", first: "pessoas" }}
            />

            {/* 3) entra finally + “tech” */}
            <TriangleStep
              external={polygonInformations.external}
              first={polygonInformations.first}
              finally={polygonInformations.finally}
              labels={{ top: "estratégia", first: "pessoas", finally: "tech" }}
            />

            {/* 4) substitui pelos textos centrais */}
            <TriangleStep
              external={polygonInformations.external}
              first={polygonInformations.first}
              finally={polygonInformations.finally}
              labels={{ centerTop: "orquestração", centerBottom: "soteria" }}
            />
          </OpacityTransitionPolygon>
          <InitialPreview
            key={serviceInformations.uid}
            title={serviceInformations.title}
            text={serviceInformations.description}
            cover={serviceInformations.cover}
            uid={serviceInformations.uid}
          />
          <ServicesPreview
            key={serviceMoreInformations.uid}
            uid={serviceMoreInformations.uid}
            title={serviceMoreInformations.title}
            sideImage={serviceMoreInformations.cover}
            texts_one={[
              serviceMoreInformations.text_one,
              serviceMoreInformations.text_two,
              serviceMoreInformations.text_three,
            ]}
            texts_two={[
              serviceMoreInformations.text_four,
              serviceMoreInformations.text_five,
              serviceMoreInformations.text_six,
            ]}
            texts_three={[
              serviceMoreInformations.text_seven,
              serviceMoreInformations.text_eight,
              "",
            ]}
          />
          <TechPreview
            key={techInformations.uid}
            title={techInformations.title}
            uid={techInformations.uid}
          />

          <Footer />
        </FullpageScroller>
      </CasesShell>
    </MenuProvider>
  );
}
