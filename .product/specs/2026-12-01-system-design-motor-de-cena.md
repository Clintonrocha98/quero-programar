---
title: System design — motor de cena interativa
status: draft
date: 2026-12-01
issue: 6
personas: [iniciante, um-passo-a-frente]
rotas: [/system-design/:topico]
decisoes: [0001]
---

# System design — motor de cena interativa

## Problema

Cada tópico explica a solução numa cena passo a passo. O motor de cena lê uma cena descrita como dado e monta a timeline GSAP que a pessoa percorre. As regras gerais estão em `.ai/guidelines/presentation/02-animacoes.md` (seção "Cena interativa").

## Decisões

As recomendações da issue foram aceitas sem debate.

1. **O passo guarda o estado completo:** quem está visível, que fluxos rodam, os rótulos e as métricas. O `?passo=N` abre sem reproduzir os passos anteriores. A lista "o que mudou" (`+ Banco`) é derivada da diferença entre dois passos.
2. > Substituída por 2026-12-02-system-design-topico-em-palco.md.

   **SVG com `viewBox` fixo de 480×300.** Nó de 96×40. Entre dois nós vizinhos fica uma folga de pelo menos 32 unidades, para as setas caberem.
3. **Um label por `passo.id`.** Avançar e voltar usam `tweenTo(label)`. O primeiro carregamento, o teclado e o reduced motion usam `seek(label)`.
4. **O fluxo de pacotes é um tween em loop dentro do passo**, fora da timeline principal e sem `gsap.ticker`. O pacote anda pelos centros dos nós da `rota`; `idaEVolta` faz o caminho de volta.
5. **Reduced motion:** o passo aparece no estado final, sem pacotes. Cada trecho de fluxo tem uma seta estática na conexão, que vale também com movimento.
6. > Substituída por 2026-12-02-system-design-topico-em-palco.md.

   **Controles:** botões Voltar e Avançar com tamanho fixo, abaixo do SVG, e as setas ← → com a cena em foco. O teclado salta direto ao label, sem animar.
7. > Substituída por 2026-12-02-system-design-topico-em-palco.md.

   **Layout:** no celular, a cena fica em cima e o texto do passo embaixo; a partir de `lg`, lado a lado (3:2).
8. **O passo vive na URL** (`?passo=N`, começa em 1). O passo 1 não escreve o parâmetro. A troca usa `replace`. Chegar ao último passo chama `aoTerminar`, que marca o tópico como lido (spec do funcionamento, decisão 2).
9. **Schema tipado.** `definirCena` tira os ids das chaves de `entidades` e `conexoes`. Um id errado em `visiveis`, `rota` ou `rotulos` quebra o `tsc`.
10. **`MotionPathPlugin` não entra:** as conexões são retas, e um tween de `x`/`y` basta.

```ts
definirCena({
  entidades: { navegador: { rotulo: 'Navegador', tipo: 'cliente', x: 70, y: 220 }, ... },
  conexoes: { 'navegador-dns': { de: 'navegador', para: 'dns' }, ... },
  passos: [
    {
      id: 'dns',
      titulo: 'Descobrir o endereço (DNS)',
      texto: '...',
      visiveis: ['navegador', 'dns', 'navegador-dns'],
      fluxos: [{ rota: ['navegador', 'dns'], idaEVolta: true }],
      rotulos: { dns: '→ 203.0.113.7' },
      metricas: [{ rotulo: 'DNS', valor: '30 ms' }],
    },
  ],
})
```

### Armadilhas da timeline

- O primeiro passo aplica `set` no tempo 0. Um espaçador de 0,01 s fica antes do label: um `seek` para o tempo 0 desfaria os `set`.
- Um label não estende a timeline. Sem o espaçador, os tweens do passo 2 começam antes do label do passo 1, e os nós ocultos aparecem com ~7% de opacidade.
- O novo passo é calculado a partir de `window.location`. O `setSearchParams` entrega os params do último render, e duas setas rápidas contariam como uma.

## Comportamento esperado

- Dado que abro `?passo=5`, então a cena aparece parada no passo 5, sem animar a entrada.
- Dado que clico em Avançar, então os nós novos entram com fade e `scale` de 0,95 para 1, e a URL vira `?passo=6`.
- Dado que a cena está em foco e aperto ← duas vezes, então ela salta dois passos sem animar.
- Dado `prefers-reduced-motion: reduce`, então cada passo aparece completo e parado, com setas e sem pacotes.
- Dado que estou no primeiro ou no último passo, então o botão daquele lado fica desabilitado, com o mesmo tamanho.
- Dado um `?passo` inválido (0, 99, texto), então a cena abre no passo 1.

## O que não faz

- Escolha na cena (grafo de estados) e simulação contínua com gerador com semente. O schema não as impede: escolha pode virar um campo do passo, e simulação um tipo de fluxo.
- Editor visual de cena.

## Onde está

`src/features/system-design/components/scene.tsx`, `hooks/use-cena-motion.ts`, `hooks/use-passo-cena.ts`, `lib/system-design-cena.ts` (`definirCena`, mudanças, setas) e as cenas em `data/system-design-<slug>.ts`.
