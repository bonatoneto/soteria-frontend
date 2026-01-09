import CaseInternalContent from "@/components/CaseInternalContent";
import { casesApi } from "@/services/strapi/api/cases";
import { Metadata } from "next";

async function getCaseData(uid: string) {
  const caseResponse = await casesApi.getByUid(uid);
  return caseResponse.data?.[0];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const caseData = await getCaseData(id);

  if (!caseData) {
    return {
      title: "Case não encontrado - Soteria Consulting",
    };
  }

  const seo = caseData?.seo;
  const caseName = caseData?.name || "Case";

  return {
    title: seo?.metaTitle || `${caseName} - Cases Soteria Consulting`,
    description:
      seo?.metaDescription ||
      caseData?.overview ||
      `Conheça o case ${caseName} desenvolvido pela Soteria Consulting`,
    alternates: {
      canonical: seo?.canonicalURL || `https://soteria.com.br/cases/${id}`,
    },
    keywords: seo?.keywords || [],
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: seo?.metaTitle || `${caseName} - Cases Soteria Consulting`,
      description:
        seo?.metaDescription ||
        caseData?.overview ||
        `Conheça o case ${caseName} desenvolvido pela Soteria Consulting`,
      siteName: "Soteria Consulting",
      type: "article",
      url: seo?.canonicalURL || `https://soteria.com.br/cases/${id}`,
      images: seo?.metaImage
        ? [
            {
              url: seo.metaImage.url,
              width: seo.metaImage.width,
              height: seo.metaImage.height,
              alt:
                seo.metaImage.alternativeText ||
                `${caseName} - Soteria Consulting`,
            },
          ]
        : caseData?.overviewCover
        ? [
            {
              url: caseData.overviewCover.url,
              width: caseData.overviewCover.width,
              height: caseData.overviewCover.height,
              alt:
                caseData.overviewCover.alternativeText ||
                `${caseName} - Soteria Consulting`,
            },
          ]
        : [],
    },
  };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const uid = id;
  const caseData = await getCaseData(uid);
  const allCasesResponse = await casesApi.getAll();
  const allCases = allCasesResponse.data || [];
  const caseIndex = allCases.findIndex((c: { uid: string }) => c.uid === uid);
  const totalCases = allCases.length;

  if (!caseData) {
    return <div>Case não encontrado</div>;
  }

  return (
    <CaseInternalContent
      caseData={caseData}
      caseIndex={caseIndex}
      totalCases={totalCases}
    />
  );
}
