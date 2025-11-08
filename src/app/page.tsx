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
import Numbers from "@/components/Numbers";
import Section from "@/components/Section";
import { MOCK_CLIENTS, MOCK_DRIVE } from "@/mock";

export default function Home() {
  return (
    <main className="font-primary">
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
        <Numbers />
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
        <Footer />
      </Section>
    </main>
  );
}
