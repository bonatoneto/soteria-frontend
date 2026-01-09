/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import InitialPreview from "@/components/About/Sections/Initial/InitialPreview";
import FullpageScroller from "@/components/FullpageScroller";
import HorizontalGrid from "@/components/HorizontalGrid";
import AnimatedMenu from "@/components/Menu";
import { useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { useEffect, useMemo, useRef, useState } from "react";

import OpacityTransitionPolygon from "@/components/About/Components/OpacityTransitionPolygon";
import TriangleStep from "@/components/About/Components/TriangleStep/TriangleStep";
// import Diagnostico from "@/components/About/Sections/Diagnostico";
// import Mensuracao from "@/components/About/Sections/Mensuracao";
import MessagePreview from "@/components/About/Sections/Message/MessagePreview";
import ServicesPreview from "@/components/About/Sections/Services/ServicesPreview";
import TechPreview from "@/components/About/Sections/Tech/TechPreview";
// import Transformacao from "@/components/About/Sections/Transformacao";
import Especialists from "@/components/About/Sections/Especialists";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import { useIsMobile } from "@/hooks";
import { BlocksContent } from "@strapi/blocks-react-renderer";

// Strapi types
interface StrapiImage {
  url: string;
  alternativeText?: string | null;
  name?: string;
  width?: number;
  height?: number;
}

interface HorizontalGridData {
  top: string;
  middle: string;
  bottom: string;
}

interface StrapiSection {
  uid: string;
  title: string;
  richText: BlocksContent;
  cover: StrapiImage;
}

interface EspecialistData {
  uid: string;
  name: string;
  description: BlocksContent;
  cover: StrapiImage;
  linkedinUrl?: string;
}

interface CategorySlideContent {
  richText: BlocksContent;
}

interface CategorySlide {
  categorySlidesContent: CategorySlideContent[];
}

interface SolutionCategory {
  categoryName: string;
  categoryCover?: StrapiImage;
  categorySlides: CategorySlide[];
}

interface SolutionsCategorySections {
  uid: string;
  title: string;
  solutionsCategories: SolutionCategory[];
}

interface TechnologyBrand {
  id: number;
  Image: StrapiImage;
}

interface TechnologiesSection {
  uid: string;
  Title: string;
  Brands: TechnologyBrand[];
}

interface AboutData {
  horizontalGrid: HorizontalGridData;
  heroSection: StrapiSection;
  especialistSection: EspecialistData[];
  solutionSection: StrapiSection;
  solutionsCategorySections: SolutionsCategorySections;
  technologiesSection: TechnologiesSection;
}

interface AboutPageContentProps {
  aboutData: AboutData;
}

export default function AboutPageContent({ aboutData }: AboutPageContentProps) {
  const [active, setActive] = useState(0);
  const isMobile = useIsMobile();
  const { setShowBackToTop, setScrollToTopHandler } = useFooter();

  useEffect(() => {
    if (isMobile !== null) {
      setActive(0);
    }
  }, [isMobile]);

  // Callback para scroll to top usando FullpageScroller
  const scrollToTopRef = useRef<((index: number) => void) | null>(null);

  const handleScrollToIndexReady = (scrollToIndex: (index: number) => void) => {
    scrollToTopRef.current = scrollToIndex;
    setScrollToTopHandler(() => scrollToIndex(0));
  };

  const handleIndexChange = (index: number) => {
    setActive(index);
  };

  const heroSection = aboutData?.heroSection;
  const especialistSection = aboutData?.especialistSection;
  const solutionsSection = aboutData?.solutionSection;
  const solutionsCategoriesSections = aboutData?.solutionsCategorySections;
  const technologiesSection = aboutData?.technologiesSection;
  const horizontalGrid = aboutData?.horizontalGrid;

  // Memoizar transformações de dados
  const filteredCategories = useMemo(
    () =>
      solutionsCategoriesSections?.solutionsCategories?.filter(
        (category: SolutionCategory) =>
          category.categorySlides && category.categorySlides.length > 0
      ) || [],
    [solutionsCategoriesSections?.solutionsCategories]
  );

  const techLogos = useMemo(
    () =>
      technologiesSection?.Brands.map((tech: TechnologyBrand) => ({
        src: tech.Image.url,
        alt: tech.Image.alternativeText || tech.Image.name || "Logo",
      })) || [],
    [technologiesSection?.Brands]
  );

  // Mostrar BackToTop apenas quando chegar no último slide (footer)
  const slidesArray = useMemo(
    () =>
      [
        <Section variant="primary" key={heroSection?.uid}>
          <InitialPreview
            title={heroSection?.title}
            text={heroSection.richText}
            cover={heroSection.cover.url}
            uid={heroSection.uid}
          />
        </Section>,
        <Section variant="secondary" key="especialists">
          <Especialists
            especialists={especialistSection.map(
              (especialist: EspecialistData) => ({
                uid: especialist.uid,
                title: especialist.name,
                text: especialist.description,
                cover: especialist.cover.url,
                linkLinkedin: especialist.linkedinUrl,
              })
            )}
            isActive={active === 1}
          />
        </Section>,
        !isMobile && (
          <Section variant="secondary" key={solutionsSection.uid}>
            <InitialPreview
              title={solutionsSection.title}
              text={solutionsSection.richText}
              cover={solutionsSection.cover.url}
              uid={solutionsSection.uid}
            />
          </Section>
        ),
        <OpacityTransitionPolygon key="polygon">
          <TriangleStep />
          <TriangleStep src="/assets/images/polygon-1.svg" />
          <TriangleStep src="/assets/images/polygon-2-new.svg" />
          <TriangleStep src="/assets/images/polygon-3-new.svg" />
          {/* <TriangleStep src="/assets/images/polygon-4.svg" />
          <TriangleStep src="/assets/images/polygon-5.svg" /> */}
        </OpacityTransitionPolygon>,
        // isMobile && (
        //   <Section variant="secondary" key={`${SERVICE_INFORMATIONS.uid}-1`}>
        //     <Diagnostico
        //       textOne={[
        //         SERVICE_MORE_INFORMATIONS.text_one,
        //         SERVICE_MORE_INFORMATIONS.text_two,
        //         SERVICE_MORE_INFORMATIONS.text_three,
        //       ]}
        //     />
        //   </Section>
        // ),
        // isMobile && (
        //   <Section variant="secondary" key={`${SERVICE_INFORMATIONS.uid}-2`}>
        //     <Transformacao
        //       textTwo={[
        //         SERVICE_MORE_INFORMATIONS.text_four,
        //         SERVICE_MORE_INFORMATIONS.text_five,
        //         SERVICE_MORE_INFORMATIONS.text_six,
        //       ]}
        //     />
        //   </Section>
        // ),
        // isMobile && (
        //   <Section variant="secondary" key={`${SERVICE_INFORMATIONS.uid}-3`}>
        //     <Mensuracao
        //       textThree={[
        //         SERVICE_MORE_INFORMATIONS.text_seven,
        //         SERVICE_MORE_INFORMATIONS.text_eight,
        //         "",
        //       ]}
        //     />
        //   </Section>
        // ),
        ...(!isMobile
          ? filteredCategories.map(
              (category: SolutionCategory, idx: number) => (
                <Section
                  variant="secondary"
                  key={`${solutionsCategoriesSections.uid}-desktop-${idx}`}
                >
                  <ServicesPreview
                    uid={`${solutionsCategoriesSections.uid}-${idx}`}
                    title={solutionsCategoriesSections.title}
                    categories={[
                      {
                        name: category.categoryName,
                        cover: category.categoryCover?.url || "",
                        slides:
                          category.categorySlides?.map(
                            (slide: CategorySlide) => ({
                              content:
                                slide.categorySlidesContent?.map(
                                  (content: CategorySlideContent) =>
                                    content.richText
                                ) || [],
                            })
                          ) || [],
                      },
                    ]}
                  />
                </Section>
              )
            ) || []
          : []),
        isMobile && (
          <Section variant="secondary" key={solutionsSection.uid}>
            <InitialPreview
              title={solutionsSection.title}
              text={solutionsSection.richText}
              cover={solutionsSection.cover.url}
              uid={solutionsSection.uid}
            />
          </Section>
        ),
        ...(isMobile
          ? filteredCategories.map(
              (category: SolutionCategory, idx: number) => (
                <Section
                  variant="secondary"
                  key={`${solutionsCategoriesSections.uid}-mobile-${idx}`}
                >
                  <MessagePreview
                    uid={`${solutionsCategoriesSections.uid}-mobile-${idx}`}
                    categories={[
                      {
                        name: category.categoryName,
                        cover: category.categoryCover?.url || "",
                        slides:
                          category.categorySlides?.map(
                            (slide: CategorySlide) => ({
                              content:
                                slide.categorySlidesContent?.map(
                                  (content: CategorySlideContent) =>
                                    content.richText
                                ) || [],
                            })
                          ) || [],
                      },
                    ]}
                  />
                </Section>
              )
            ) || []
          : []),
        <TechPreview
          key={technologiesSection?.uid}
          title={technologiesSection?.Title}
          uid={technologiesSection?.uid}
          logos={techLogos}
        />,
        <Section as="footer" key="footer" variant="secondary">
          <Footer />,
        </Section>,
      ].filter(Boolean),
    [
      heroSection,
      especialistSection,
      solutionsSection,
      solutionsCategoriesSections,
      filteredCategories,
      technologiesSection,
      techLogos,
      isMobile,
      active,
    ]
  );

  // Mostrar BackToTop quando chegar no último slide (footer)
  useEffect(() => {
    const isLastSlide = active === slidesArray.length - 1;
    setShowBackToTop(isLastSlide);
  }, [active, slidesArray.length, setShowBackToTop]);

  return (
    <MenuProvider>
      <h1 className="sr-only">Quem Somos - Soteria Consultoria</h1>
      <AnimatedMenu />
      <HorizontalGrid
        activeIndex={active}
        topLabel={horizontalGrid?.top}
        middleLabel={horizontalGrid?.middle}
        bottomLabel={horizontalGrid?.bottom}
      >
        <FullpageScroller
          onIndexChange={handleIndexChange}
          onScrollToIndexReady={handleScrollToIndexReady}
        >
          {slidesArray}
        </FullpageScroller>
      </HorizontalGrid>
      <BackToTop />
    </MenuProvider>
  );
}
