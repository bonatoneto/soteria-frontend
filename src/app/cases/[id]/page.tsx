import AboutSection from "@/components/CaseSections/About";
import KeyMoments from "@/components/CaseSections/KeyMoments";
import ProblemSection from "@/components/CaseSections/Problem";
import ResultSection from "@/components/CaseSections/Result";
import SolutionSection from "@/components/CaseSections/Solution";
import Footer from "@/components/Footer";
import Numbers from "@/components/Numbers";
import Section from "@/components/Section";
import SetDividerLabels from "@/components/SetDividerLabels";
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
  const problemSection = caseData.problem;
  const solutionSection = caseData.solution;
  const resultSection = caseData.result;
  const highlightsSection = caseData.highlights;
  const keyMomentsSection = caseData.keyMoments;

  return (
    <main className="font-primary">
      <SetDividerLabels
        topLabel="think"
        middleLabel="build"
        bottomLabel={"scale"}
      />
      <Section variant="secondary">
        <AboutSection
          title={aboutSection.title}
          description={aboutSection.description}
          whatWeDid={aboutSection.whatWeDid}
        />
      </Section>
      <Section variant="primary">
        <ProblemSection
          title={problemSection.title}
          text={problemSection.text}
          coverImage={problemSection.coverImage}
        />
      </Section>
      <Section variant="secondary">
        <SolutionSection
          title={solutionSection.title}
          text={solutionSection.text}
          coverImage={solutionSection.coverImage}
        />
      </Section>
      <Section variant="primary">
        <ResultSection
          title={resultSection.title}
          text={resultSection.text}
          coverImage={resultSection.coverImage}
        />
      </Section>
      <Section variant="secondary">
        <Numbers
          variant="secondary"
          titleContent={{
            title: highlightsSection.title,
            colSpan: 6,
            rowStart: 1,
            colStart: 1,
          }}
          numbers={[
            {
              number: highlightsSection.numbers[0].value,
              description: highlightsSection.numbers[0].label,
              colSpan: 1,
              rowStart: 2,
              colStart: 7,
            },
            {
              number: highlightsSection.numbers[1].value,
              description: highlightsSection.numbers[1].label,
              colSpan: 1,
              rowStart: 2,
              colStart: 9,
            },
            {
              number: highlightsSection.numbers[2].value,
              description: highlightsSection.numbers[2].label,
              colSpan: 1,
              rowStart: 2,
              colStart: 11,
            },
          ]}
          coverImage={{
            src: highlightsSection.coverImage,
            alt: highlightsSection.title,
            colSpan: 6,
            rowStart: 1,
            colStart: 7,
          }}
        />
      </Section>
      <Section variant="primary">
        <KeyMoments
          title={keyMomentsSection.title}
          text={keyMomentsSection.text}
          coverImage={keyMomentsSection.coverImage}
        />
      </Section>
      <Section as={"footer"} variant="secondary">
        <Footer showBackToTop={true} />
      </Section>
    </main>
  );
}
