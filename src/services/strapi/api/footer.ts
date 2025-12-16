import { strapiClient } from "../client";

export const footerApi = {
  get: async () => {
    const response = await strapiClient.get('/footer', {
      params: {
        populate: '*',
      },
    });
    return response.data;
  }
}
