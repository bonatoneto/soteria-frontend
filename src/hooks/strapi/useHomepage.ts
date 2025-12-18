'use client';

import { homepageApi } from '@/services/strapi/api/homepage';
import { useEffect, useState } from 'react';

export function useHomepage() {
  const [homepage, setHomepage] = useState<any>(null);

  useEffect(() => {
    homepageApi.getAll()
      .then((result: any) => {
        setHomepage(result.data || null);
      })
      .catch((err: any) => console.error('Erro ao buscar homepage:', err))
  }, []);

  return { homepage };
}
