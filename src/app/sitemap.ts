import { casesApi } from '@/services/strapi/api/cases'
import { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://soteria.com.br'
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/cases`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/quem-somos`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contato`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]

  try {
    const casesResponse = await casesApi.getAll()
    const cases = casesResponse?.data || []

    const casesRoutes: MetadataRoute.Sitemap = cases.map((caseItem: any) => ({
      url: `${baseUrl}/cases/${caseItem.uid}`,
      lastModified: new Date(caseItem.updatedAt || new Date()),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }))

    return [...staticRoutes, ...casesRoutes]
  } catch (error) {
    console.error('Erro ao buscar cases para sitemap:', error)
    return staticRoutes
  }
}
