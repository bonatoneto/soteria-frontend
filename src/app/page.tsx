import HomePageClient from "@/components/Home";
import { homepageApi } from "@/services/strapi/api/homepage";

export default async function Home() {
  const homepageResponse = await homepageApi.getAll();
  const homepageData = homepageResponse?.data;

  return <HomePageClient homepage={homepageData} />;
}
