# 🐛 Debug: Populate não retorna dados

## Problema Comum

O `populate: "deep"` não funciona em algumas versões do Strapi ou precisa de configuração especial.

---

## ✅ Soluções (teste nessa ordem):

### **1. Use `populate: "*"` (mais simples)**

```typescript
// src/services/strapi/api/homepage.ts
params: {
  populate: "*",  // ← Traz todos os campos de primeiro nível
}
```

**Quando usar:** Quando você tem campos simples (texto, número, etc) e relações diretas.

---

### **2. Especifique os campos manualmente**

```typescript
params: {
  'populate[gridHorizontal]': '*',
  'populate[hero]': '*',
  'populate[services]': '*',
}
```

**Quando usar:** Quando `populate: "*"` não traz tudo.

---

### **3. Use populate profundo (nested)**

```typescript
params: {
  'populate[gridHorizontal][populate]': '*',
}
```

**Quando usar:** Quando tem campos dentro de campos (nested).

---

### **4. Instale plugin (Strapi v4+)**

Se nada funcionar, você pode precisar do plugin `strapi-plugin-populate-deep`:

```bash
# No projeto do Strapi (backend)
npm install strapi-plugin-populate-deep
```

Depois reinicie o Strapi e use:

```typescript
params: {
  populate: "deep",  // Agora funciona!
}
```

---

## 🔍 Como debugar:

### **1. Veja o console do navegador**

Quando você rodar o projeto, vai aparecer:

```
🔍 Resposta completa do Strapi: { data: {...}, meta: {...} }
📦 Dados da homepage: { data: {...}, meta: {...} }
```

**Clique** nesses objetos no console para ver a estrutura completa!

---

### **2. Teste direto no navegador**

Abra essa URL no navegador:

```
http://localhost:1337/api/homepage?populate=*
```

Você vai ver exatamente o que o Strapi está retornando.

---

### **3. Teste diferentes populate**

```
http://localhost:1337/api/homepage?populate=deep
http://localhost:1337/api/homepage?populate=*
http://localhost:1337/api/homepage?populate[gridHorizontal]=*
```

Veja qual retorna os dados que você precisa.

---

## 📖 Exemplos práticos:

### Se a estrutura no Strapi é:

```
Homepage
  ├─ gridHorizontal (component)
  │    ├─ title (text)
  │    └─ items (relation)
  ├─ hero (component)
  └─ services (component)
```

### Use isso:

```typescript
params: {
  'populate[gridHorizontal][populate]': '*',
  'populate[hero]': '*',
  'populate[services]': '*',
}
```

---

## 🎯 Qual usar?

1. **Comece com `populate: "*"`** (mais simples)
2. Se não funcionar, **especifique os campos**
3. Se ainda não funcionar, **instale o plugin**

---

## ⚡ Dica rápida:

Para ver EXATAMENTE o que está vindo:

```typescript
// No hook useHomepage.ts
useEffect(() => {
  homepageApi.getAll()
    .then(result => {
      console.log('📦 TUDO:', result);
      console.log('📦 DATA:', result.data);
      console.log('📦 ATTRIBUTES:', result.data?.attributes);

      setHomepage(result.data || null);
    })
}, []);
```

Veja no console qual nível tem os dados que você precisa! 🚀
