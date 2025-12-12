import AboutPageContent from "@/components/About";
import { FooterProvider } from "@/contexts/FooterContext";
import { aboutApi } from "@/services/strapi/api/about";


export default async function AboutPage() {
  const aboutPageResponse = await aboutApi.getAll();
  const aboutPageData = aboutPageResponse?.data;

  return (
    <FooterProvider>
      <AboutPageContent aboutData={aboutPageData} />
    </FooterProvider>
  );
}
