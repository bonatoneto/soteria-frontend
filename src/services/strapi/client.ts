import axios, { AxiosInstance, AxiosRequestConfig } from "axios";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337/api";
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

const createStrapiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: STRAPI_URL,
    timeout: 10000, // 10 segundos
    headers: {
      "Content-Type": "application/json",
    },
  });

  client.interceptors.request.use(
    (config) => {
      if (STRAPI_TOKEN) {
        config.headers.Authorization = `Bearer ${STRAPI_TOKEN}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  client.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        "Erro desconhecido";
      const status = error.response?.status || "Sem status";

      console.error(`Erro Strapi [${status}]:`, message);

      return Promise.reject(error);
    }
  );

  return client;
};

/**
 * Instância única do cliente Strapi
 * Use este objeto em todo o projeto para fazer requisições
 *
 * Exemplo básico:
 * ```typescript
 * // GET
 * const response = await strapiClient.get('/cases');
 * const cases = response.data;
 *
 * // GET com parâmetros
 * const response = await strapiClient.get('/cases', {
 *   params: { populate: 'deep', sort: 'createdAt:desc' }
 * });
 *
 * // POST
 * await strapiClient.post('/cases', {
 *   data: { title: 'Novo Case', uid: 'novo-case' }
 * });
 *
 * // PUT
 * await strapiClient.put('/cases/1', {
 *   data: { title: 'Título Atualizado' }
 * });
 *
 * // DELETE
 * await strapiClient.delete('/cases/1');
 * ```
 */
export const strapiClient = createStrapiClient();

// ⭐ BONUS: Exporta o tipo do Axios para usar em outros arquivos
export type { AxiosRequestConfig };
