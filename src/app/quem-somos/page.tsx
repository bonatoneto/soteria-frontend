import AboutPageContent from "@/components/About";
import { aboutApi } from "@/services/strapi/api/about";
import { Metadata } from "next";

async function getAboutPageData() {
  const aboutResponse = await aboutApi.getAll();
  return aboutResponse?.data;
}

export async function generateMetadata(): Promise<Metadata>{
  const aboutData = await getAboutPageData();
  const seo = aboutData?.seo;

  return {
    title: seo?.metaTitle || "Soteria Consulting",
    description:
      seo?.metaDescription ||
      "Consultoria boutique que transforma empresas através de estratégia, tecnologia e pessoas. Orquestramos sua jornada para o futuro com profundidade e maestria.",
    alternates: {
      canonical: seo?.canonicalURL || "https://soteria.com.br/quem-somos",
    },
    keywords: seo?.keywords || [],
    openGraph: {
      title: seo?.metaTitle || "Soteria Consulting",
      description:
        seo?.metaDescription ||
        "Consultoria boutique que transforma empresas através de estratégia, tecnologia e pessoas. Orquestramos sua jornada para o futuro com profundidade e maestria.",
      siteName: seo?.metaTitle || "Soteria Consulting",
      type: "website",
      url: seo?.canonicalURL || "https://soteria.com.br",
      images: seo?.metaImage
        ? [
            {
              url: seo.metaImage.url,
              width: seo.metaImage.width,
              height: seo.metaImage.height,
              alt: seo.metaImage.alternativeText || "Soteria Consulting",
            },
          ]
        : [],
    }
  };
}

export default async function AboutPage() {
  const aboutPageData = await getAboutPageData();

  return <AboutPageContent aboutData={aboutPageData} />;
}
