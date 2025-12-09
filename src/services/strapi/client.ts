/**
 * Cliente HTTP para comunicação com a API do Strapi usando Axios
 *
 * Este arquivo configura o Axios para facilitar requisições ao Strapi.
 * Muito mais simples que fetch puro!
 */

import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

// Pega as URLs das variáveis de ambiente (.env)
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337/api';
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

/**
 * Cria e configura a instância do Axios
 *
 * Aqui configuramos tudo que é comum a todas as requisições:
 * - URL base
 * - Headers padrão
 * - Token de autenticação
 * - Timeout
 */
const createStrapiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: STRAPI_URL,
    timeout: 10000, // 10 segundos
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // ⭐ INTERCEPTOR - Adiciona o token automaticamente em TODAS as requisições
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

  // ⭐ INTERCEPTOR - Trata erros de forma centralizada
  client.interceptors.response.use(
    (response) => {
      // Se deu certo, retorna só os dados (sem precisar fazer .data.data)
      return response;
    },
    (error) => {
      // Melhora a mensagem de erro
      const message = error.response?.data?.error?.message || error.message || 'Erro desconhecido';
      const status = error.response?.status || 'Sem status';

      console.error(`❌ Erro Strapi [${status}]:`, message);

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
