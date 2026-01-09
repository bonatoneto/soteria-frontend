import { strapiClient } from "../client";

export const casesApi = {
  getAll: async () => {
    const response = await strapiClient.get("/cases", {
      params: {
        populate: "*",
      },
    });
    return response.data;
  },

  getByUid: async (uid: string) => {
    const response = await strapiClient.get("/cases", {
      params: {
        "filters[uid][$eq]": uid,
        populate: {
          caseSection: {
            populate: "*",
          },
          overviewCover: true,
          case: true,
          seo: {
            populate: "*",
          },
        },
      },
    });
    return response.data;
  },

  getById: async (id: number) => {
    const response = await strapiClient.get(`/cases/${id}`, {
      params: {
        populate: "*",
      },
    });
    return response.data;
  },
};
