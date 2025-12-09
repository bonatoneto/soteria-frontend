/**
 * API de Cases - funções para buscar dados de cases do Strapi
 *
 * Este arquivo contém funções específicas para trabalhar com cases.
 * Cada função usa o strapiClient (Axios) que criamos.
 */

import { strapiClient } from '../client';

/**
 * API de Cases
 *
 * Exemplo de uso:
 * ```typescript
 * // Buscar todos
 * const response = await casesApi.getAll();
 * const cases = response.data.data; // Strapi retorna { data: [...], meta: {...} }
 *
 * // Buscar por UID
 * const response = await casesApi.getByUid('gazin');
 * const gazinCase = response.data.data[0];
 * ```
 */
export const casesApi = {
  /**
   * Busca todos os cases
   */
  getAll: async () => {
    const response = await strapiClient.get('/cases', {
      params: {
        populate: 'deep', // Traz todos os campos relacionados
      },
    });
    return response.data; // Axios já retorna os dados em .data
  },

  /**
   * Busca um case específico pelo UID
   *
   * Exemplo:
   * const result = await casesApi.getByUid('gazin');
   * const gazinCase = result.data[0]; // Retorna array, pegue o [0]
   */
  getByUid: async (uid: string) => {
    const response = await strapiClient.get('/cases', {
      params: {
        'filters[uid][$eq]': uid, // Filtra pelo UID
        populate: 'deep',
      },
    });
    return response.data;
  },

  /**
   * Busca um case pelo ID
   *
   * Exemplo:
   * const result = await casesApi.getById(1);
   * const caseData = result.data;
   */
  getById: async (id: number) => {
    const response = await strapiClient.get(`/cases/${id}`, {
      params: {
        populate: 'deep',
      },
    });
    return response.data;
  },
};
