# 📝 Exemplo de Migração - Página de Cases

## 🎯 Antes e Depois

### ❌ ANTES (usando MOCK)

```typescript
// src/app/(divider)/cases/page.tsx
"use client";

import { CASES } from "@/mock"; // ← Dados mockados

function CasesPageContent() {
  const [active, setActive] = useState(0);

  const totalSlides = CASES.length + 1; // ← Usando mock

  const slides = [
    ...CASES.map((caseItem) => ( // ← Iterando sobre mock
      <Section variant="primary" key={caseItem.uid}>
        <CasePreview
          title={caseItem.title}
          text={caseItem.overviewText}
          cover={caseItem.cover}
          uid={caseItem.uid}
        />
      </Section>
    )),
    // ...
  ];

  return (/* ... */);
}
```

---

### ✅ DEPOIS (usando Strapi)

```typescript
// src/app/(divider)/cases/page.tsx
"use client";

import { useCases } from "@/hooks/strapi/useCases"; // ← Hook do Strapi
import { CASES } from "@/mock"; // ← Mantém como fallback

function CasesPageContent() {
  const [active, setActive] = useState(0);
  const { setShowBackToTop, setScrollToTopHandler, setIsFooterVisible } = useFooter();

  // ⭐ Busca dados do Strapi
  const { cases: strapiCases, loading, error } = useCases();

  // ⭐ Usa Strapi se disponível, senão usa mock
  const cases = strapiCases.length > 0
    ? strapiCases.map(c => ({
        uid: c.attributes.uid,
        title: c.attributes.title,
        overviewText: c.attributes.overviewText,
        cover: c.attributes.cover,
        category: c.attributes.category,
      }))
    : CASES; // Fallback para mock

  const totalSlides = cases.length + 1;
  const isFooter = active === totalSlides - 1;

  const getLabels = () => {
    if (isFooter) {
      return {
        topLabel: "think",
        middleLabel: "build",
        bottomLabel: "scale",
      };
    } else {
      const currentCase = cases[active];
      const category = currentCase?.category || "Area do Cliente";

      return {
        topLabel: "cases",
        middleLabel: category,
        bottomLabel: (
          <AnimatedIndex
            value={active + 1}
            total={cases.length}
          />
        ),
      };
    }
  };

  const labels = getLabels();

  const handleScrollToIndexReady = (scrollToIndex: (index: number) => void) => {
    setScrollToTopHandler(() => scrollToIndex(0));
  };

  const handleIndexChange = (index: number) => {
    setActive(index);
  };

  useEffect(() => {
    const isLastSlide = active === totalSlides - 1;
    setShowBackToTop(isLastSlide);
    setIsFooterVisible(isLastSlide);
  }, [active, totalSlides, setShowBackToTop, setIsFooterVisible]);

  // ⭐ Mostra loading enquanto busca do Strapi
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900" />
        <span className="ml-3 text-lg">Carregando cases...</span>
      </div>
    );
  }

  // ⭐ Se der erro, mostra aviso mas usa mock (não quebra a página)
  const slides = [
    ...cases.map((caseItem) => (
      <Section variant="primary" key={caseItem.uid}>
        <CasePreview
          title={caseItem.title}
          text={caseItem.overviewText}
          cover={caseItem.cover}
          uid={caseItem.uid}
        />
      </Section>
    )),
    <Section as="footer" variant="secondary" key="footer">
      <Footer fullWidth={true} />
    </Section>,
  ];

  return (
    <MenuProvider>
      <AnimatedMenu />
      <h1 className="sr-only">Cases - Projetos de Transformação Digital</h1>

      {/* ⭐ Aviso se estiver usando mock (Strapi offline) */}
      {error && (
        <div className="fixed top-20 right-4 bg-yellow-50 border border-yellow-200 p-3 rounded shadow-lg z-50">
          ⚠️ Usando dados mockados (Strapi offline)
        </div>
      )}

      <HorizontalGrid
        activeIndex={active}
        topLabel={labels.topLabel}
        middleLabel={labels.middleLabel}
        bottomLabel={labels.bottomLabel}
        labelTransitionDelay={250}
      >
        <FullpageScroller
          onIndexChange={handleIndexChange}
          onScrollToIndexReady={handleScrollToIndexReady}
        >
          {slides}
        </FullpageScroller>
      </HorizontalGrid>
    </MenuProvider>
  );
}

export default function CasesPage() {
  return <CasesPageContent />;
}
```

---

## 🎨 Versão Mais Limpa (Opcional)

Se preferir uma versão mais organizada, pode criar um hook customizado:

```typescript
// src/hooks/useCasesWithFallback.ts
'use client';

import { useCases } from '@/hooks/strapi/useCases';
import { CASES } from '@/mock';

/**
 * Hook que tenta buscar do Strapi, mas usa mock como fallback
 */
export function useCasesWithFallback() {
  const { cases: strapiCases, loading, error } = useCases();

  // Transforma dados do Strapi para o formato esperado
  const cases = strapiCases.length > 0
    ? strapiCases.map(c => ({
        uid: c.attributes.uid,
        title: c.attributes.title,
        overviewText: c.attributes.overviewText,
        cover: c.attributes.cover,
        category: c.attributes.category,
      }))
    : CASES;

  return {
    cases,
    loading,
    error,
    isUsingMock: strapiCases.length === 0 && !loading,
  };
}
```

Agora a página fica assim:

```typescript
// src/app/(divider)/cases/page.tsx
"use client";

import { useCasesWithFallback } from "@/hooks/useCasesWithFallback";
// ... outros imports

function CasesPageContent() {
  const [active, setActive] = useState(0);
  const { cases, loading, error, isUsingMock } = useCasesWithFallback(); // ← Muito mais limpo!

  if (loading) {
    return <LoadingScreen />;
  }

  // ... resto do código igual
}
```

---

## 📊 Comparação de Mudanças

| Aspecto | Antes (Mock) | Depois (Strapi) |
|---------|--------------|-----------------|
| **Fonte de dados** | Hardcoded no código | CMS dinâmico |
| **Atualização** | Precisa deploy | Atualiza em tempo real |
| **Loading** | Instantâneo | Tem estado de loading |
| **Erros** | Nunca falha | Precisa tratar erros |
| **Fallback** | Não tem | Usa mock se Strapi offline |

---

## 🚀 Outras Opções de Implementação

### Opção 1: Sem fallback (só Strapi)

```typescript
const { cases, loading, error } = useCases();

if (loading) return <Loading />;
if (error) return <ErrorPage error={error} />;

// Usa direto os dados do Strapi
```

### Opção 2: Híbrido com cache

```typescript
const { cases, loading } = useCases();

// Enquanto carrega, mostra mock
const displayCases = loading ? CASES : cases.map(/* transform */);
```

### Opção 3: Server Component (sem "use client")

Se você não precisar de interatividade client-side:

```typescript
// Remove "use client"
import { casesApi } from '@/services/strapi/api/cases';

export default async function CasesPage() {
  const result = await casesApi.getAll();
  const cases = result.data;

  return (
    <div>
      {cases.map(c => (
        <CasePreview {...c.attributes} />
      ))}
    </div>
  );
}

// Revalidar a cada hora
export const revalidate = 3600;
```

---

## ✅ Checklist de Migração

- [ ] Instalar Axios (`npm install axios`)
- [ ] Criar `client.ts` com configuração do Strapi
- [ ] Criar `api/cases.ts` com funções de busca
- [ ] Criar hook `useCases` (opcional, mas recomendado)
- [ ] Atualizar página para usar hook
- [ ] Adicionar estado de loading
- [ ] Adicionar tratamento de erros
- [ ] Testar com Strapi offline (fallback)
- [ ] Configurar variáveis de ambiente
- [ ] Deploy! 🚀

---

## 🎯 Próximos Passos

1. Migrar uma página por vez
2. Começar com a mais simples (ex: testimonials)
3. Manter mocks como fallback durante a migração
4. Remover mocks quando tudo estiver estável

**Dica:** Não precisa migrar tudo de uma vez! Migre gradualmente. 😊
