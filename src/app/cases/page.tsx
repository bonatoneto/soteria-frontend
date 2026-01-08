import CasesPageContent from "@/components/CasesPreviewContent";
import { casesApi } from "@/services/strapi/api/cases";

export default async function CasesPage() {
  const casesPreviewResponse = await casesApi.getAllCasesPreview();
  const casesPreviewData = casesPreviewResponse?.data;

  return <CasesPageContent cases={casesPreviewData} />;
}
