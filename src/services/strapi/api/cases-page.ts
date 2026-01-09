import { strapiClient } from "../client"

export const casesPreviewApi = {
  getAllCasesPreview: async () => {
    const response = await strapiClient.get('/cases', {
      params: {
        fields: ['name', 'uid', 'overview'],
        populate: {
          overviewCover: {
            fields: ['url', 'alternativeText', 'name', 'width', 'height'],
          },
          case: {
            fields: ['name'],
          },
        },
        sort: ['name:asc'],
      },
    });
    return response.data;
  },

  getSeo: async () => {
    const response = await strapiClient.get("/cases-preview", {
      params: {
        populate: "*",
      },
    })
    return response.data
  }
}
