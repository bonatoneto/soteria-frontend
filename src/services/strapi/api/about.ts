import { strapiClient } from "../client";

export const aboutApi = {
  getAll: async () => {
    const response = await strapiClient.get("/about", {
      params: {
        populate: "*",
      },
    });
    return response.data;
  }
}
