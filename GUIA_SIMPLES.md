# 🚀 Guia Super Simples - Strapi

## 📦 O que você tem agora

```
src/
├── services/strapi/
│   ├── client.ts          → Cliente Axios (já configurado)
│   └── api/
│       └── cases.ts       → Funções para buscar cases
└── hooks/strapi/
    └── useCases.ts        → Hook React para usar em componentes
```

---

## ✅ Como usar (3 passos)

### 1. Em um Client Component ("use client")

```typescript
'use client';

import { useCases } from '@/hooks/strapi/useCases';

export default function MinhaPagina() {
  const { cases, loading } = useCases();

  if (loading) return <div>Carregando...</div>;

  return (
    <div>
      {cases.map((item) => (
        <div key={item.id}>
          <h2>{item.attributes.title}</h2>
          <p>{item.attributes.category}</p>
        </div>
      ))}
    </div>
  );
}
```

### 2. Direto com useEffect (sem hook)

```typescript
'use client';

import { useEffect, useState } from 'react';
import { casesApi } from '@/services/strapi/api/cases';

export default function MinhaPagina() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    casesApi.getAll()
      .then(result => setCases(result.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Carregando...</div>;

  return (
    <div>
      {cases.map(c => <h2 key={c.id}>{c.attributes.title}</h2>)}
    </div>
  );
}
```

### 3. Em Server Component (sem "use client")

```typescript
import { casesApi } from '@/services/strapi/api/cases';

export default async function MinhaPagina() {
  const result = await casesApi.getAll();
  const cases = result.data;

  return (
    <div>
      {cases.map(c => <h2 key={c.id}>{c.attributes.title}</h2>)}
    </div>
  );
}
```

---

## 🎯 Estrutura dos dados retornados

```typescript
// O Strapi retorna assim:
{
  data: [
    {
      id: 1,
      attributes: {
        title: "Gazin",
        uid: "gazin",
        category: "Varejo",
        overviewText: "...",
        cover: "https://..."
      }
    }
  ]
}
```

Então você acessa assim:
- `result.data` → Array de cases
- `result.data[0]` → Primeiro case
- `result.data[0].attributes.title` → "Gazin"

---

## ⚙️ Configuração (.env.local)

```bash
NEXT_PUBLIC_STRAPI_API_URL=http://localhost:1337/api
STRAPI_API_TOKEN=seu_token_aqui
```

---

## 📝 Criar hook para outros endpoints

Quer buscar testimonials? É só copiar o padrão:

```typescript
// src/hooks/strapi/useTestimonials.ts
'use client';

import { useEffect, useState } from 'react';
import { strapiClient } from '@/services/strapi/client';

export function useTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    strapiClient.get('/testimonials', { params: { populate: '*' } })
      .then(res => setTestimonials(res.data.data || []))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return { testimonials, loading };
}
```

Uso:
```typescript
const { testimonials, loading } = useTestimonials();
```

---

## 🔥 Isso é TUDO que você precisa!

**Não complica!** Essa estrutura é suficiente para 90% dos casos.

Se precisar de algo mais específico, pergunte. Mas comece simples! 😊
