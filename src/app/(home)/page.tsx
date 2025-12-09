import HomePageClient from "@/components/Home";
import { homepageApi } from "@/services/strapi/api/homepage";

export default async function Home() {
  const homepageResponse = await homepageApi.getAll();
  const homepageData = homepageResponse?.data;
  console.log(homepageData);

  return <HomePageClient homepage={homepageData} />;
}

// Revalidar a cada 1 hora (3600 segundos)
export const revalidate = 3600;
