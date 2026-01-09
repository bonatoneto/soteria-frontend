import CasesPageContent from "@/components/CasesPreviewContent";
import { casesPreviewApi } from "@/services/strapi/api/cases-page";
import { Metadata } from "next";

async function getCasesPageData() {
  const casesPageResponse = await casesPreviewApi.getAllCasesPreview();
  const casesPageSeo = await casesPreviewApi.getSeo();
  return {
    data: casesPageResponse?.data,
    seoData: casesPageSeo?.data
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const casesPageData = await getCasesPageData();
  const seo = casesPageData?.seoData.seo;

  return {
    title: seo?.metaTitle || "Cases - Soteria Consulting",
    description:
      seo?.metaDescription ||
      "Conheça os projetos transformadores que desenvolvemos. Cases de sucesso em estratégia, tecnologia e inovação.",
    alternates: {
      canonical: seo?.canonicalURL || "https://soteria.com.br/cases",
    },
    keywords: seo?.keywords || [],
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: seo?.metaTitle || "Cases - Soteria Consulting",
      description:
        seo?.metaDescription ||
        "Conheça os projetos transformadores que desenvolvemos. Cases de sucesso em estratégia, tecnologia e inovação.",
      siteName: seo?.metaTitle || "Soteria Consulting",
      type: "website",
      url: seo?.canonicalURL || "https://soteria.com.br/cases",
      images: seo?.metaImage
        ? [
            {
              url: seo.metaImage.url,
              width: seo.metaImage.width,
              height: seo.metaImage.height,
              alt: seo.metaImage.alternativeText || "Cases Soteria Consulting",
            },
          ]
        : [],
    },
  };
}

export default async function CasesPage() {
  const casesPreviewData = await getCasesPageData();

  return <CasesPageContent cases={casesPreviewData.data} />;
}
