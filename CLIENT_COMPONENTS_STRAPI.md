# 🎯 Como Consumir Strapi em Client Components ("use client")

## 📚 Índice
1. [Usando Hooks (Recomendado)](#1-usando-hooks-recomendado)
2. [Usando useEffect Diretamente](#2-usando-useeffect-diretamente)
3. [Busca Manual com Botão](#3-busca-manual-com-botão)
4. [Com Fallback para Mocks](#4-com-fallback-para-mocks)
5. [Boas Práticas](#5-boas-práticas)

---

## 1. Usando Hooks (✅ Recomendado)

### Exemplo 1: Lista de Cases

```typescript
'use client';

import { useCases } from '@/hooks/strapi/useCases';

export default function CasesList() {
  const { cases, loading, error } = useCases();

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
        <span className="ml-2">Carregando cases...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded p-4">
        <p className="text-red-600">Erro ao carregar cases: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cases.map((caseItem) => (
        <div key={caseItem.id} className="border rounded-lg p-4 hover:shadow-lg transition">
          <h2 className="text-xl font-bold">{caseItem.attributes.title}</h2>
          <p className="text-gray-600">{caseItem.attributes.category}</p>
          <p className="mt-2">{caseItem.attributes.overviewText}</p>
        </div>
      ))}
    </div>
  );
}
```

### Exemplo 2: Detalhes de um Case

```typescript
'use client';

import { useCase } from '@/hooks/strapi/useCases';

interface CaseDetailsProps {
  uid: string;
}

export default function CaseDetails({ uid }: CaseDetailsProps) {
  const { caseData, loading, error } = useCase(uid);

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error.message}</div>;
  if (!caseData) return <div>Case não encontrado</div>;

  const { title, category, overviewText, cover } = caseData.attributes;

  return (
    <article>
      <img src={cover} alt={title} className="w-full h-64 object-cover rounded" />
      <h1 className="text-3xl font-bold mt-4">{title}</h1>
      <span className="text-gray-500">{category}</span>
      <p className="mt-4">{overviewText}</p>
    </article>
  );
}
```

### Exemplo 3: Hook Genérico

```typescript
'use client';

import { useStrapi } from '@/hooks/strapi/useStrapi';

export default function Testimonials() {
  const { data, loading, error } = useStrapi('/testimonials', {
    autoFetch: true,
    config: {
      params: {
        populate: '*',
        sort: 'createdAt:desc',
      }
    }
  });

  if (loading) return <div>Carregando depoimentos...</div>;
  if (error) return <div>Erro ao carregar depoimentos</div>;

  const testimonials = data?.data || [];

  return (
    <div className="space-y-4">
      {testimonials.map((item: any) => (
        <blockquote key={item.id} className="border-l-4 border-blue-500 pl-4">
          <p className="italic">"{item.attributes.text}"</p>
          <footer className="mt-2">
            <strong>{item.attributes.author}</strong>
            <span className="text-gray-500"> - {item.attributes.role}</span>
          </footer>
        </blockquote>
      ))}
    </div>
  );
}
```

---

## 2. Usando useEffect Diretamente

Se você preferir não usar hooks customizados:

```typescript
'use client';

import { useEffect, useState } from 'react';
import { casesApi } from '@/services/strapi/api/cases';

export default function MyComponent() {
  const [cases, setCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const result = await casesApi.getAll();
        setCases(result.data || []);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []); // Array vazio = executa só uma vez

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error.message}</div>;

  return (
    <div>
      {cases.map((c) => (
        <div key={c.id}>{c.attributes.title}</div>
      ))}
    </div>
  );
}
```

---

## 3. Busca Manual com Botão

Para buscar dados apenas quando o usuário clicar:

```typescript
'use client';

import { useState } from 'react';
import { casesApi } from '@/services/strapi/api/cases';

export default function ManualFetch() {
  const [cases, setCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {
    setLoading(true);
    try {
      const result = await casesApi.getAll();
      setCases(result.data || []);
    } catch (error) {
      console.error('Erro:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleFetch}
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {loading ? 'Carregando...' : 'Buscar Cases'}
      </button>

      <div className="mt-4">
        {cases.map((c) => (
          <div key={c.id}>{c.attributes.title}</div>
        ))}
      </div>
    </div>
  );
}
```

---

## 4. Com Fallback para Mocks

Útil durante desenvolvimento:

```typescript
'use client';

import { useEffect, useState } from 'react';
import { casesApi } from '@/services/strapi/api/cases';
import { MOCK_CLIENTS } from '@/mock'; // Seus mocks atuais

export default function CasesWithFallback() {
  const [cases, setCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [useMock, setUseMock] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const result = await casesApi.getAll();
        setCases(result.data || []);
        setUseMock(false);
      } catch (err) {
        console.warn('⚠️ Strapi indisponível, usando mocks:', err);
        setCases(MOCK_CLIENTS as any);
        setUseMock(true);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <div>Carregando...</div>;

  return (
    <div>
      {useMock && (
        <div className="bg-yellow-50 border border-yellow-200 p-3 mb-4 rounded">
          ⚠️ Usando dados mockados (Strapi offline)
        </div>
      )}

      {cases.map((c) => (
        <div key={c.uid || c.id}>
          <h2>{c.title || c.attributes?.title}</h2>
        </div>
      ))}
    </div>
  );
}
```

---

## 5. Boas Práticas

### ✅ Use Suspense (Next.js 14+)

```typescript
'use client';

import { Suspense } from 'react';
import CasesList from './CasesList';

export default function Page() {
  return (
    <Suspense fallback={<div>Carregando cases...</div>}>
      <CasesList />
    </Suspense>
  );
}
```

### ✅ Componente de Loading Reutilizável

```typescript
// components/Loading.tsx
export function Loading() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      <span className="ml-2 text-gray-600">Carregando...</span>
    </div>
  );
}

// Uso
import { Loading } from '@/components/Loading';

if (loading) return <Loading />;
```

### ✅ Componente de Erro Reutilizável

```typescript
// components/ErrorMessage.tsx
interface ErrorMessageProps {
  error: Error;
  retry?: () => void;
}

export function ErrorMessage({ error, retry }: ErrorMessageProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded p-4">
      <h3 className="text-red-800 font-semibold">Ops! Algo deu errado</h3>
      <p className="text-red-600 mt-1">{error.message}</p>
      {retry && (
        <button
          onClick={retry}
          className="mt-3 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Tentar novamente
        </button>
      )}
    </div>
  );
}

// Uso
import { ErrorMessage } from '@/components/ErrorMessage';

if (error) return <ErrorMessage error={error} retry={refetch} />;
```

### ✅ Hook com Refetch

```typescript
'use client';

import { useStrapi } from '@/hooks/strapi/useStrapi';

export default function CasesWithRefetch() {
  const { data, loading, error, refetch } = useStrapi('/cases', {
    config: { params: { populate: 'deep' } }
  });

  return (
    <div>
      <button
        onClick={refetch}
        className="mb-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        🔄 Recarregar
      </button>

      {loading && <div>Carregando...</div>}
      {error && <ErrorMessage error={error} retry={refetch} />}
      {data && (
        <div>
          {data.data.map((item: any) => (
            <div key={item.id}>{item.attributes.title}</div>
          ))}
        </div>
      )}
    </div>
  );
}
```

---

## 🎯 Resumo - Quando usar cada abordagem

| Abordagem | Quando usar |
|-----------|-------------|
| **Hooks customizados** | ✅ Situação mais comum, código limpo e reutilizável |
| **useEffect direto** | Quando precisa de lógica específica complexa |
| **Busca manual** | Formulários, ações do usuário |
| **Com fallback** | Durante desenvolvimento ou quando Strapi pode estar offline |

---

## 🚀 Exemplo Completo - Página Real

```typescript
'use client';

import { useCases } from '@/hooks/strapi/useCases';
import { Loading } from '@/components/Loading';
import { ErrorMessage } from '@/components/ErrorMessage';

export default function CasesPage() {
  const { cases, loading, error, refetch } = useCases();

  if (loading) return <Loading />;
  if (error) return <ErrorMessage error={error} retry={refetch} />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Nossos Cases</h1>
        <button
          onClick={refetch}
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded"
        >
          🔄 Atualizar
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cases.map((caseItem) => {
          const { title, category, overviewText, cover } = caseItem.attributes;

          return (
            <article
              key={caseItem.id}
              className="border rounded-lg overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={cover}
                alt={title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <span className="text-sm text-gray-500 uppercase">
                  {category}
                </span>
                <h2 className="text-xl font-bold mt-1">{title}</h2>
                <p className="text-gray-600 mt-2 line-clamp-3">
                  {overviewText}
                </p>
                <a
                  href={`/cases/${caseItem.attributes.uid}`}
                  className="text-blue-600 hover:underline mt-3 inline-block"
                >
                  Ver case completo →
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
```

Pronto! Agora você tem tudo para consumir Strapi em Client Components! 🎉
