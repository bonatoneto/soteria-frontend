import ContactContent from "@/components/ContactContent";
import { contactApi } from "@/services/strapi/api/contact";
import { Metadata } from "next";

async function getContactPageData() {
  const contactResponse = await contactApi.getAll();
  return contactResponse?.data;
}

export async function generateMetadata(): Promise<Metadata> {
  const contactData = await getContactPageData();
  const seo = contactData?.seo;

  return {
    title: seo?.metaTitle || "Soteria Consulting",
    description:
      seo?.metaDescription ||
      "Consultoria boutique que transforma empresas através de estratégia, tecnologia e pessoas. Orquestramos sua jornada para o futuro com profundidade e maestria.",
    alternates: {
      canonical: seo?.canonicalURL || "https://soteria.com.br/contato",
    },
    keywords: seo?.keywords || [],
    openGraph: {
      title: seo?.metaTitle || "Soteria Consulting",
      description:
        seo?.metaDescription ||
        "Consultoria boutique que transforma empresas através de estratégia, tecnologia e pessoas. Orquestramos sua jornada para o futuro com profundidade e maestria.",
      siteName: seo?.metaTitle || "Soteria Consulting",
      type: "website",
      url: seo?.canonicalURL || "https://soteria.com.br/contato",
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
    },
  };
}

export default async function ContactPage() {
  const contactData = await getContactPageData();

  return <ContactContent contactData={contactData} />;
}
