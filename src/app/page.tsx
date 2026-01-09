import HomePageClient from "@/components/Home";
import { homepageApi } from "@/services/strapi/api/homepage";
import { Metadata } from "next";

async function getHomepageData() {
  const homepageResponse = await homepageApi.getAll();
  return homepageResponse?.data;
}

export async function generateMetadata(): Promise<Metadata>{
  const homepageData = await getHomepageData();
  const seo = homepageData?.seo;

  return {
    title: seo?.metaTitle || "Soteria Consulting",
    description:
      seo?.metaDescription ||
      "Consultoria boutique que transforma empresas através de estratégia, tecnologia e pessoas. Orquestramos sua jornada para o futuro com profundidade e maestria.",
    alternates: {
      canonical: seo?.canonicalURL || "https://soteria.com.br",
    },
    keywords: seo?.keywords || [],
    robots: {
      index: true,
      follow: true,
    },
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

export default async function Home() {
  const homepageData = await getHomepageData();
  return <HomePageClient homepage={homepageData} />;
}
