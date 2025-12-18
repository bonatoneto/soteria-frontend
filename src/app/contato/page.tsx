import ContactContent from "@/components/ContactContent";
import { contactApi } from "@/services/strapi/api/contact";

export default async function ContactPage() {
  const contactResponse = await contactApi.getAll();
  const contactData = contactResponse?.data;

  return <ContactContent contactData={contactData} />;
}
