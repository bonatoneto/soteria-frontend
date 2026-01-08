import CaseInternalContent from "@/components/CaseInternalContent";
import { casesApi } from "@/services/strapi/api/cases";

export default async function CasePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const uid = id;
  const caseResponse = await casesApi.getByUid(uid);
  const caseData = caseResponse.data?.[0];
  const allCasesResponse = await casesApi.getAllCasesPreview();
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
