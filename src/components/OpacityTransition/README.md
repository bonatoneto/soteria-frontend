# OpacityTransition

Componente genérico para criar transições de opacidade entre elementos filhos com suporte a navegação via scroll e touch.

## Recursos

- ✨ Transições suaves de opacidade com GSAP
- 📱 Suporte completo a touch (swipe)
- 🖱️ Suporte a scroll do mouse (wheel)
- 🎯 Animações de texto customizáveis
- 🔔 Callbacks para eventos de navegação
- ⚡ Controle de cooldown para evitar múltiplas transições
- 🎨 Totalmente customizável via props

## Uso Básico

```tsx
import OpacityTransition from '@/components/OpacityTransition'

function MyComponent() {
  return (
    <OpacityTransition>
      <div>Slide 1</div>
      <div>Slide 2</div>
      <div>Slide 3</div>
    </OpacityTransition>
  )
}
```

## Uso com Callbacks

```tsx
import OpacityTransition from '@/components/OpacityTransition'

function MyComponent() {
  const [currentIndex, setCurrentIndex] = useState(0)

  return (
    <OpacityTransition
      onIndexChange={(index) => {
        setCurrentIndex(index)
        console.log('Navegou para:', index)
      }}
      onReachEnd={() => {
        console.log('Chegou ao final!')
        // Pode mostrar o footer, por exemplo
      }}
      onLeaveEnd={() => {
        console.log('Voltou do final')
      }}
    >
      <div>Slide 1</div>
      <div>Slide 2</div>
      <div>Slide 3</div>
    </OpacityTransition>
  )
}
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|-----------|
| `children` | `ReactNode[]` | **obrigatório** | Array de elementos que serão exibidos com transição |
| `onReachEnd` | `() => void` | `undefined` | Callback quando tenta avançar além do último elemento |
| `onLeaveEnd` | `() => void` | `undefined` | Callback quando volta do último elemento |
| `onIndexChange` | `(index: number) => void` | `undefined` | Callback quando o índice atual muda |
| `transitionDuration` | `number` | `1` | Duração da transição em segundos |
| `wheelCooldown` | `number` | `100` | Cooldown entre transições em ms |
| `deltaThreshold` | `number` | `50` | Threshold mínimo de deltaY para detectar scroll |
| `swipeThreshold` | `number` | `50` | Threshold mínimo de swipe em pixels |
| `textSelectors` | `string` | `'h1, h2, h3, p, a, .text-content'` | Seletores CSS para elementos com animação de texto |

## Customização de Animações

### Ajustar duração da transição

```tsx
<OpacityTransition transitionDuration={0.5}>
  {/* Transições mais rápidas */}
</OpacityTransition>
```

### Customizar elementos animados

```tsx
<OpacityTransition textSelectors="h1, h2, .custom-text">
  {/* Apenas h1, h2 e elementos com classe .custom-text terão animação */}
</OpacityTransition>
```

### Ajustar sensibilidade

```tsx
<OpacityTransition
  deltaThreshold={100}  // Menos sensível ao scroll
  swipeThreshold={80}   // Requer swipe maior
  wheelCooldown={200}   // Mais tempo entre transições
>
  {/* ... */}
</OpacityTransition>
```

## Exemplo Completo: Galeria de Cases

```tsx
import OpacityTransition from '@/components/OpacityTransition'
import CasePreview from '@/components/CasesPreview/CasePreview'
import { CASES } from '@/mock'

function CasesGallery() {
  const [showFooter, setShowFooter] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  return (
    <div>
      <OpacityTransition
        onReachEnd={() => setShowFooter(true)}
        onLeaveEnd={() => setShowFooter(false)}
        onIndexChange={setCurrentIndex}
        transitionDuration={1}
      >
        {CASES.map((caseItem) => (
          <CasePreview
            key={caseItem.uid}
            title={caseItem.title}
            text={caseItem.overviewText}
            cover={caseItem.cover}
            uid={caseItem.uid}
          />
        ))}
      </OpacityTransition>

      {showFooter && <Footer />}
    </div>
  )
}
```

## Diferenças com FullPageScroller

| Característica | OpacityTransition | FullPageScroller |
|----------------|-------------------|------------------|
| Tipo de transição | Fade in/out com opacidade | Scroll nativo |
| Animação de texto | Sim (escala + fade) | Não |
| Posicionamento | Absolute/Fixed | Scroll normal |
| Integração HorizontalGrid | Manual | Automática |
| Uso recomendado | Galerias, apresentações | Páginas completas |

## Quando Usar

### ✅ Use OpacityTransition quando:
- Precisa de transições suaves de opacidade
- Quer animações de texto customizadas
- Está criando uma galeria ou apresentação
- Precisa de controle fino sobre as transições

### ❌ Use FullPageScroller quando:
- Quer seguir o padrão do projeto
- Precisa de integração com HorizontalGrid
- Quer scroll nativo do navegador
- Está criando páginas completas

## Notas Técnicas

### Performance
- Usa `will-change` implicitamente via GSAP
- Todos os elementos não-ativos têm `pointer-events: none`
- Apenas um elemento é visível por vez

### Acessibilidade
- Considera adicionar navegação por teclado se necessário
- Elementos ocultos têm `visibility: hidden` para screen readers

### Browser Support
- Requer GSAP
- Funciona em todos os browsers modernos
- Touch events funcionam em dispositivos móveis

## Migração de OpacityTransitionCases

Se você está migrando do antigo `OpacityTransitionCases`:

```diff
- import OpacityTransitionCases from '@/components/OpacityTransitionCases'
+ import OpacityTransition from '@/components/OpacityTransition'

- <OpacityTransitionCases
+ <OpacityTransition
    onReachEnd={handleReachEnd}
    onLeaveEnd={handleLeaveEnd}
    onIndexChange={onIndexChange}
  >
    {children}
- </OpacityTransitionCases>
+ </OpacityTransition>
```

As props são 100% compatíveis!
