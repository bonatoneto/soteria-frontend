import Drive from "@/components/Drive";
import Footer from "@/components/Footer";
import ClientApresentation from "@/components/HomeSections/ClientApresentation";
import Clients from "@/components/HomeSections/Clients";
import Drivers from "@/components/HomeSections/Drivers";
import Hero from "@/components/HomeSections/Hero";
import ManifestSection from "@/components/HomeSections/ManifestSection";
import Services from "@/components/HomeSections/Services";
import Testimonials from "@/components/HomeSections/Testimonials";
import VideoSection from "@/components/HomeSections/Video";
import AnimatedMenu from "@/components/Menu";
import Numbers from "@/components/Numbers";
import Section from "@/components/Section";
import SetDividerLabels from "@/components/SetDividerLabels";
import DividersLayout from "@/components/DividersLayout";
import { MenuProvider } from "@/contexts/MenuContext";
import { MOCK_CLIENTS, MOCK_DRIVE } from "@/mock";

export default function Home() {
  return (
    <MenuProvider>
      <AnimatedMenu />
      <DividersLayout>
        <main className="font-primary">
          <SetDividerLabels
            topLabel="orchestrating"
            middleLabel="the transition"
            bottomLabel="to the future"
          />
          <Section variant="primary">
            <Hero />
          </Section>
          <VideoSection videoPath="/assets/video-testimonials.mp4" />
          <Section variant="secondary">
            <ManifestSection />
          </Section>
          <Section variant="secondary">
            <Clients />
          </Section>
          {MOCK_CLIENTS.map((client) => (
            <Section key={client.uid} variant="primary">
              <ClientApresentation
                uid={client.uid}
                title={client.title}
                segment={client.segment}
                description={client.description}
                coverImage={client.coverImage}
                coverType={client.coverType}
                coverOpacity={client.coverOpacity}
              />
            </Section>
          ))}
          <Section variant="secondary">
            <Numbers
              variant="primary"
              titleContent={{
                title: "By the numbers",
                colSpan: 8,
                rowStart: 1,
                colStart: 1,
              }}
              numbers={[
                {
                  number: "+13",
                  description: "bilhões de reais é o faturamento somado de nossos clientes",
                  colSpan: 1,
                  rowStart: 2,
                  colStart: 3,
                  marginLeft: "ml-8",
                },
                {
                  number: "26",
                  description: "é o número de estados em que nossos clientes estão presentes",
                  colSpan: 1,
                  rowStart: 2,
                  colStart: 5,
                  marginLeft: "ml-2",
                },
                {
                  number: "+15",
                  description: "bilhões de reais é o faturamento somado de nossos clientes",
                  colSpan: 1,
                  rowStart: 2,
                  colStart: 7,
                  marginLeft: "ml-8",
                },
                {
                  number: "10",
                  description: "é o nosso NPS (satisfação de nossos clientes)",
                  colSpan: 1,
                  rowStart: 2,
                  colStart: 9,
                  marginLeft: "ml-7",
                },
              ]}
            />
          </Section>
          <Section variant="primary">
            <Drivers />
          </Section>
          {MOCK_DRIVE.map((drive) => (
            <Section key={drive.uid} variant="secondary">
              <Drive title={drive.title} text={drive.text} />
            </Section>
          ))}
          <Section variant="primary">
            <Services />
          </Section>
          <Section variant="primary">
            <Testimonials />
          </Section>
          <Section as="footer" variant="secondary">
            <Footer showBackToTop={true} />
          </Section>
        </main>
      </DividersLayout>
    </MenuProvider>
  );
}
