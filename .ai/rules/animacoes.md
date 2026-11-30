---
paths:
  - 'src/**/*.tsx'
  - 'src/lib/gsap.ts'
  - 'src/lib/animations.ts'
  - 'src/hooks/use-*-motion.ts'
  - 'tailwind.config.js'
---

# Animações

A ferramenta e o processo ficam em `.ai/guidelines/presentation/02-animacoes.md`. Esta rule descreve o que o código já faz.

## Uma ferramenta por propriedade

| Propriedade | Quem anima |
| --- | --- |
| `transform` (`x`, `y`, `scale`, `rotation`), `opacity`, `clipPath`, `strokeDashoffset`, `flexGrow` | GSAP |
| `color`, `background-color`, `border-color`, `box-shadow`, `filter` | classe (`hover:`, `transition-colors`, `transition-[border-color,box-shadow]`) |

- Liste as propriedades da transição CSS. Não use `transition-all`, `transition-transform` nem `transition-opacity`.
- Não declare `keyframes` nem `animation` no `tailwind.config.js`.
- As exceções são o feedback de carregamento (`animate-spin`, `animate-pulse` no `Skeleton`) e o arraste do dnd-kit (`transform` e `transition` em `src/features/curriculo/components/inline/inline-tags.tsx`), que a própria lib controla.

## GSAP entra por `@/lib`

- Importe `gsap` de `@/lib/gsap`, nunca de `'gsap'`. O arquivo registra `ScrollTrigger` e `useGSAP` uma vez.
- Um movimento que se repete vira preset em `@/lib/animations` (`fadeUp`, `dropIn`, `growUp`, `spinOnce`, `dashFlow`, `typewriter`, `caretBlink`). O preset termina no estilo natural do elemento.
- O alvo de um tween é marcado com um atributo `data-*` em inglês (`data-step`, `data-reveal`, `data-hover-arrow`) e selecionado dentro do `scope`.

## Um hook por tipo de movimento

Componentes não chamam `useGSAP` direto: usam um destes hooks, que já tratam `prefers-reduced-motion`.

| Movimento | Hook | Com reduced motion |
| --- | --- | --- |
| Entrada ao montar ou ao rolar até o elemento | `useEntranceMotion(animate, { scope, dependencies? })` | Nada roda; o elemento fica no estilo natural |
| Mudança de estado (aberto, fechado, passo ativo) | `useStateMotion((instant) => …, { scope, dependencies })` | `instant` é `true`: aplique o estado com `duration: 0` |
| Hover, press, foco dentro | `useHoverMotion(motions, { focusWithin?, anyPointer? })`, com os handlers espalhados no gatilho | O estado muda na hora, sem animar |

```tsx
const movimentoCard = useHoverMotion([{ target: '[data-hover-arrow]', hover: { x: 4 }, duration: 0.15 }])

<Link to={href} className="group" {...movimentoCard}>
  <ArrowRight data-hover-arrow className="h-4 w-4" aria-hidden="true" />
</Link>
```

- `useStateMotion` também passa `instant: true` na primeira execução: o estado inicial aparece sem animar no carregamento.
- Controle que aparece no hover também aparece com o foco dentro e com toque: `{ focusWithin: true, anyPointer: true }`, como nos controles do currículo.

## Peças prontas

- `FadeUp` (`@/components/ui/fade-up`): um bloco que entra com `fadeUp` ao montar. Para repetir a entrada quando o conteúdo troca, mude a `key`.
- `ToggleIcon` (`@/components/ui/toggle-icon`): um ícone que gira com um booleano (chevron de abrir e fechar).

## Revelar ao rolar

Use `scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true }` dentro de `useEntranceMotion`, como em `src/features/mentoria/components/ciclo-mentoria.tsx`. Não crie `IntersectionObserver`.
