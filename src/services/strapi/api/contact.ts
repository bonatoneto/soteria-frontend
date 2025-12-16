import { strapiClient } from "../client";

export const contactApi = {
  getAll: async () => {
    const response = await strapiClient.get("/contact", {
      params: {
        populate: "*",
      },
    });
    return response.data;
  }
}
