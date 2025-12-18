import { strapiClient } from "../client"

export const homepageApi = {
  getAll: async () => {
    const response = await strapiClient.get("/homepage", {
      params: {
        populate: "*",
      },
    })
    return response.data
  }
}
