# Como Usar o Cliente Strapi - Guia Prático

## 1. Entendendo o que foi criado

### O Cliente (`client.ts`)
É como um "mensageiro" que sabe fazer requisições HTTP para o Strapi. Ele:
- Adiciona automaticamente o token de autenticação
- Constrói URLs com parâmetros
- Trata erros
- Retorna dados em JSON

### A API de Cases (`api/cases.ts`)
São funções específicas que usam o cliente para buscar cases. É uma camada de abstração que facilita o uso.

---

## 2. Como usar em uma PÁGINA (Server Component)

```typescript
// src/app/(divider)/cases/page.tsx
import { casesApi } from '@/services/strapi/api/cases';

export default async function CasesPage() {
  // Busca os dados diretamente do Strapi
  const response = await casesApi.getAll();

  // O Strapi retorna dados no formato:
  // { data: [...], meta: {...} }
  const cases = response.data;

  return (
    <div>
      <h1>Cases</h1>
      {cases.map((caseItem) => (
        <div key={caseItem.id}>
          <h2>{caseItem.attributes.title}</h2>
          <p>{caseItem.attributes.category}</p>
        </div>
      ))}
    </div>
  );
}

// Revalidar a cada 1 hora
export const revalidate = 3600;
```

---

## 3. Como usar em uma PÁGINA DINÂMICA

```typescript
// src/app/(divider)/cases/[id]/page.tsx
import { casesApi } from '@/services/strapi/api/cases';

interface Props {
  params: { id: string };
}

export default async function CasePage({ params }: Props) {
  const response = await casesApi.getByUid(params.id);
  const caseData = response.data[0]; // Retorna array, pegamos o primeiro

  if (!caseData) {
    return <div>Case não encontrado</div>;
  }

  return (
    <div>
      <h1>{caseData.attributes.title}</h1>
      <p>{caseData.attributes.overviewText}</p>
      <p>Categoria: {caseData.attributes.category}</p>
    </div>
  );
}
```

---

## 4. Como usar DIRETAMENTE o cliente (sem a camada de API)

```typescript
// Em qualquer arquivo
import { strapiClient } from '@/services/strapi/client';

async function buscarTestimonials() {
  const response = await strapiClient.get('/testimonials', {
    params: {
      'populate': '*',
      'sort': 'createdAt:desc',
    }
  });

  return response.data;
}
```

---

## 5. Exemplo com TRY/CATCH (tratamento de erros)

```typescript
import { casesApi } from '@/services/strapi/api/cases';

export default async function CasesPage() {
  try {
    const response = await casesApi.getAll();
    const cases = response.data;

    return (
      <div>
        {cases.map((item) => (
          <div key={item.id}>{item.attributes.title}</div>
        ))}
      </div>
    );
  } catch (error) {
    console.error('Erro ao buscar cases:', error);

    // Retorna um fallback
    return <div>Erro ao carregar cases</div>;
  }
}
```

---

## 6. Diferenças entre Dev e Prod

### Desenvolvimento (.env.local)
```bash
NEXT_PUBLIC_STRAPI_API_URL=http://localhost:1337/api
STRAPI_API_TOKEN=seu_token_dev_aqui
```

### Produção (variáveis no Vercel/servidor)
```bash
NEXT_PUBLIC_STRAPI_API_URL=https://seu-cms.strapi.io/api
STRAPI_API_TOKEN=seu_token_prod_aqui
```

O código **NÃO MUDA**! O cliente automaticamente usa as variáveis corretas do ambiente.

---

## 7. Testando localmente

1. Certifique-se que seu Strapi está rodando:
```bash
# No projeto do Strapi
npm run develop
```

2. Configure o .env.local no frontend:
```bash
NEXT_PUBLIC_STRAPI_API_URL=http://localhost:1337/api
STRAPI_API_TOKEN=seu_token_aqui
```

3. Use em qualquer página:
```typescript
import { strapiClient } from '@/services/strapi/client';

// Teste simples
const data = await strapiClient.get('/cases');
console.log(data);
```

---

## 8. Fluxo Visual

```
┌─────────────────┐
│  Sua Página     │
│  (cases/page)   │
└────────┬────────┘
         │ chama
         ▼
┌─────────────────┐
│  casesApi.      │
│  getAll()       │
└────────┬────────┘
         │ usa
         ▼
┌─────────────────┐
│  strapiClient.  │
│  get()          │
└────────┬────────┘
         │ faz fetch para
         ▼
┌─────────────────┐
│  Strapi API     │
│  localhost:1337 │
└─────────────────┘
```

---

## 9. Próximos Passos

1. ✅ Cliente criado (`client.ts`)
2. ✅ API de cases criada (`api/cases.ts`)
3. ⏳ Criar types do Strapi (para TypeScript)
4. ⏳ Criar outras APIs (testimonials, clients, etc)
5. ⏳ Migrar páginas atuais para usar Strapi

---

## 10. Dúvidas Comuns

**Q: Por que usar essa camada em vez de fetch direto?**
R: Organização! Você centraliza a lógica de autenticação, headers, e tratamento de erros em um só lugar.

**Q: Posso usar isso em Client Components?**
R: Sim! Basta criar um hook ou chamar dentro de useEffect.

**Q: Como adiciono filtros complexos?**
R: Use os params:
```typescript
strapiClient.get('/cases', {
  params: {
    'filters[category][$eq]': 'Varejo',
    'filters[title][$contains]': 'Gazin',
  }
})
```

**Q: E se o Strapi estiver offline?**
R: O try/catch captura o erro. Você pode retornar dados mockados como fallback.
