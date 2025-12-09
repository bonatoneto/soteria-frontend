'use client';

import { useEffect, useState } from 'react';
import { casesApi } from '@/services/strapi/api/cases';

/**
 * Hook simples: busca todos os cases
 * Retorna: { cases, loading, error }
 */
export function useCases() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    casesApi.getAll()
      .then(result => setCases(result.data || []))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return { cases, loading };
}
