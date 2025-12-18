"use client";
import ClientsHorizontal from "@/components/ClientsHorizontal";
import Footer from "@/components/Footer";
import FullpageScroller from "@/components/FullpageScroller";
import Circle from "@/components/HomeSections/Circle";
import Drivers from "@/components/HomeSections/Drivers";
import Hero from "@/components/HomeSections/Hero";
import ManifestSection from "@/components/HomeSections/ManifestSection";
import Services from "@/components/HomeSections/Services";
import HomeTechPreview from "@/components/HomeSections/TechPreview/TechPreview";
import Testimonials from "@/components/HomeSections/Testimonials";
import VideoSection from "@/components/HomeSections/Video";
import HorizontalGrid from "@/components/HorizontalGrid";
import AnimatedMenu from "@/components/Menu";
import Numbers from "@/components/Numbers";
import Section from "@/components/Section";
import { useFooter } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { useEffect, useMemo, useState } from "react";
import { ClientApresentationProps } from "../HomeSections/ClientApresentation";

interface HomePageClientProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  homepage: any; // sem tempo para tipar certinho
}

interface DriversSectionProps {
  uid: string;
  title: string;
  text: string;
  cover?: {
    url: string;
  }
}

export default function HomePageClient({ homepage }: HomePageClientProps) {
  const [active, setActive] = useState(0);
  const { setScrollToTopHandler } = useFooter();

  const pageTitle = homepage?.pageTitle || "Soteria";
  const horizontalLabels = homepage?.HorizontalGrid;
  const heroContent = homepage?.HeroSection;
  const videoSection =
    "https://prismic-videos.s3.us-east-2.amazonaws.com/hls/soteria/Soteria_-_Video_Institucional_V2.m3u8";
  const manifestContent = homepage?.DiscourseSection;
  const clientsSection = homepage?.BrandsSection;
  const clientsCasesData = homepage?.casesPreview;
  const servicesSection = homepage?.ServicesSection;
  const driversSection = homepage?.DriversSection;
  const testimonialsSection = homepage?.DepositionsSection;

  const numbersSection = useMemo(() => ({
    sectionTitle: {
      title: homepage.NumbersTitle,
      colSpan: 8,
      rowStart: 1,
      colStart: 1,
    },
    numbers: [
      {
        number: homepage?.Number?.[0]?.number || "",
        description: homepage?.Number?.[0]?.text || "",
        colSpan: 2,
        rowStart: 2,
        colStart: 3,
      },
      {
        number: homepage?.Number?.[1]?.number || "",
        description: homepage?.Number?.[1]?.text || "",
        colSpan: 2,
        rowStart: 2,
        colStart: 5,
        marginLeft: "mr-14",
      },
      {
        number: homepage?.Number?.[2]?.number || "",
        description: homepage?.Number?.[2]?.text || "",
        colSpan: 2,
        rowStart: 2,
        colStart: 7,
        marginLeft: "ml-8",
      },
      {
        number: homepage?.Number?.[3]?.number || "",
        description: homepage?.Number?.[3]?.text || "",
        colSpan: 2,
        rowStart: 2,
        colStart: 9,
        marginLeft: "ml-7",
      },
    ],
  }), [homepage.NumbersTitle, homepage?.Number]);

  const clientsCases = useMemo(() =>
    clientsCasesData.cases.map(
      (caseItem: ClientApresentationProps) => ({
        uid: caseItem.uid,
        name: caseItem.name,
        case: caseItem.case,
        overview: caseItem.overview,
        overviewCover: caseItem.overviewCover,
      })
    ), [clientsCasesData.cases]
  );

  const mappedDrivers = useMemo(() =>
    driversSection.map((driver: DriversSectionProps) => ({
      uid: driver.uid,
      title: driver.title,
      text: driver.text,
      coverUrl: driver.cover?.url || null,
    })), [driversSection]
  );

  useEffect(() => {
    return () => setScrollToTopHandler(null);
  }, [setScrollToTopHandler]);

  const handleScrollToIndexReady = (scrollToIndex: (index: number) => void) => {
    setScrollToTopHandler(() => scrollToIndex(0));
  };

  console.log(servicesSection);


  return (
    <MenuProvider>
      <AnimatedMenu />
      <main className="font-primary">
        <h1 className="sr-only">{pageTitle}</h1>
        <HorizontalGrid
          activeIndex={active}
          isHidden={active === 1}
          topLabel={horizontalLabels?.top}
          middleLabel={horizontalLabels?.middle}
          bottomLabel={horizontalLabels?.bottom}
        >
          <FullpageScroller
            activeIndex={active}
            onIndexChange={setActive}
            onScrollToIndexReady={handleScrollToIndexReady}
          >
            <Section variant="primary">
              <Hero text={heroContent?.text} cover={heroContent?.cover.url} />
            </Section>
            <VideoSection videoPath={videoSection} />
            <Section variant="secondary">
              <ManifestSection text={manifestContent?.richText} />
            </Section>
            <Section variant="secondary">
              <HomeTechPreview
                logos={clientsSection?.Brands}
                title={clientsSection?.Title}
                uid="clientes"
              />
            </Section>
            <Section variant="primary">
              <ClientsHorizontal
                clients={clientsCases}
                isActive={active === 4}
              />
            </Section>
            <Section variant="secondary">
              <Numbers
                variant="primary"
                titleGray
                titleContent={numbersSection.sectionTitle}
                numbers={numbersSection.numbers}
                isActive={active === 5}
              />
            </Section>
            <Section variant="primary">
              <Drivers
                drivers={mappedDrivers}
                isActive={active === 6}
              />
            </Section>
            <Section variant="primary">
              <Services
                title={servicesSection?.title}
                text={servicesSection?.text}
                coverUrl={servicesSection?.cover?.url}
              />
            </Section>
            <Section variant="secondary">
              <Circle
                key={active === 8 ? "active" : "inactive"}
                isActive={active === 8}
              />
            </Section>
            <Section variant="secondary">
              <Testimonials
                title={testimonialsSection?.Title}
                cover={testimonialsSection?.coverMedia.url}
                testimonials={testimonialsSection?.Depositions}
              />
            </Section>
            <Section as="footer" variant="secondary">
              <Footer showBackToTop={true} />
            </Section>
          </FullpageScroller>
        </HorizontalGrid>
      </main>
    </MenuProvider>
  );
}
