import { footerApi } from "@/services/strapi/api/footer";
import { useEffect, useState } from "react";

export function useFooterData() {
  const [footer, setFooter] = useState<any>(null);

  useEffect(() => {
    footerApi.get()
      .then(result => setFooter(result.data))
      .catch(error => console.error("Error fetching footer data:", error));
  }, [])

  return { footer };
}
