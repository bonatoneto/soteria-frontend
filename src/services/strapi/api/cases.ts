import { strapiClient } from '../client';

export const casesApi = {
  getAll: async () => {
    const response = await strapiClient.get('/cases', {
      params: {
        populate: '*',
      },
    });
    return response.data;
  },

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

  getByUid: async (uid: string) => {
    const response = await strapiClient.get('/cases', {
      params: {
        'filters[uid][$eq]': uid,
        populate: {
        caseSection: {
          populate: '*'
        },
        overviewCover: true,
        case: true,
      }
      },
    });
    return response.data;
  },

  getById: async (id: number) => {
    const response = await strapiClient.get(`/cases/${id}`, {
      params: {
        populate: '*',
      },
    });
    return response.data;
  },
};
