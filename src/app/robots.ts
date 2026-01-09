import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/', '/.next/'],
    },
    sitemap: 'https://soteria.com.br/sitemap.xml',
  }
}
