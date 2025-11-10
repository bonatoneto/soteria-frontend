import AboutSection from "@/components/CaseSections/About";
import Section from "@/components/Section";
import { CASES } from "@/mock";

export default async function CasePage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;

  const caseData = CASES.find((c) => c.uid === id);

  if (!caseData) {
    return <div>Case não encontrado</div>;
  }

  const aboutSection = caseData.about;



  return (
    <main className="font-primary">
      <Section variant="secondary">
        <AboutSection
          title={aboutSection.title}
          description={aboutSection.description}
          whatWeDid={aboutSection.whatWeDid}
        />
      </Section>
    </main>
  );
}
