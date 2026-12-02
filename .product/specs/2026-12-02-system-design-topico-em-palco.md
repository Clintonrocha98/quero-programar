---
title: System design — tópico em palco com cena isométrica
status: draft
date: 2026-12-02
personas: [iniciante, um-passo-a-frente]
rotas: [/system-design/:topico]
decisoes: [0001, 0002]
substitui:
  - 2026-12-01-system-design-anatomia-do-topico.md (decisões 1 e 3, layout)
  - 2026-12-01-system-design-motor-de-cena.md (decisões 2, 6 e 7)
---

# System design — tópico em palco com cena isométrica

## Por que

Hoje a página do tópico é uma rolagem de 10 blocos, e a cena divide 3:2 com o texto do passo. O autor quer que a cena seja o centro do estudo, no formato do designed-to-scale: o diagrama ocupa a maior parte da tela, os passos ficam embaixo e um painel à direita traz o resto. O conteúdo do QueroProgramar é maior que o da referência (código, mundo real, trade-offs, quiz, recursos), então o painel precisa de abas.

Um protótipo comparou 4 linguagens visuais para a cena: isométrico, plano com ícones, diagrama de sequência e terminal ASCII. **Venceu o isométrico ilustrado.** O autor pediu animações e transições melhores que as do protótipo.

## Metas

- A página do tópico **não rola** (sem scroll Y), no desktop e no celular. Só o conteúdo de uma aba rola, dentro do painel.
- A cena isométrica é o palco: ocupa a maior largura e altura possíveis.
- Uma cena nova continua sendo **um dado novo, não um componente novo** (`02-animacoes.md`), validado pelo `tsc`.
- As transições entre passos são contínuas e reversíveis, e os pacotes mostram o fluxo de cada passo.

## Fora de escopo

- Câmera (pan e zoom) que foca nos nós do passo.
- Escolha dentro da cena e simulação contínua (já fora de escopo no motor).
- Nós com variação de arte por tópico (ilustração feita à mão).
- Mudar `/system-design` (apresentação) ou a sidebar das outras seções.

## Anti-metas

- A página rolar no desktop por causa de conteúdo comprido. O excesso rola dentro da aba.
- Uma cena que exige TSX próprio para ficar boa.
- Uma lib de animação nova (Lottie, Rive, Motion). A animação é GSAP + SVG.

## Abordagens

| | Abordagem | Ganha | Paga |
| --- | --- | --- | --- |
| **A (escolhida)** | Evoluir o motor atual: o schema `definirCena`/`Passo` fica; a `Entidade` ganha posição na grade isométrica; o renderer desenha cada nó pela forma do `tipo` | Cena = dado, `tsc` cobra os ids, timeline e `?passo=N` já existem | Migrar as 4 cenas e reescrever partes das specs |
| B | SVG livre por tópico, o motor só anima por `data-*` | Arte livre | Contradiz `02-animacoes.md` ("uma cena nova é um dado novo"); perde a validação por tipo |
| — | Imagens prontas (PNG, Lottie) | — | Não dá para animar pacotes sobre a imagem; entraria uma lib nova. Descartada |

O autor escolheu A.

## Layout

### Desktop (a partir de `lg`)

```
┌──────────────────────────────────────────────────────┬──────────────────┐
│ [≡ Módulos]  01. Fundamentos / Tópico 1 de 4          │ Passo│Código│... │
│ Como uma requisição viaja        [8 min][Júnior][7 p] │──────────────────│
│ descrição                                             │ PASSO 5 / 7      │
├──────────────────────────────────────────────────────┤ título           │
│ [DNS 30ms][Conexão 60ms]...[Total]    [⏸ Pausar]      │ texto            │
│                                                      │ o que mudou      │
│                 CENA ISOMÉTRICA                      │ você vai aprender│
│                                                      │   (rola dentro)  │
│ ● requisição ● resposta                              │──────────────────│
├──────────────────────────────────────────────────────┤ [← Voltar]       │
│ ①──②──③──④──⑤──⑥──⑦   (nomes curtos dos passos)        │ [Próximo: … →]   │
└──────────────────────────────────────────────────────┴──────────────────┘
```

- A página ocupa `100dvh` e não rola.
- **Sem sidebar fixa no tópico.** O botão "Módulos" abre a `SystemDesignSidebar` no `SidebarDrawer`, o mesmo do celular. A apresentação `/system-design` continua com o layout QP.
- O painel direito tem largura fixa (cerca de 400 px) e a cena ocupa o resto.
- As métricas do passo ficam sobre a cena, no canto superior esquerdo, e a legenda no canto inferior.

### Celular (abaixo de `lg`)

```
┌───────────────────┐
│ header global h-16│  (já existe, abre o drawer)
│ Tópico 1 de 4     │
│ CENA (~40%)       │
├───────────────────┤
│  ←   5 / 7   →    │
├───────────────────┤
│[Passo]Cód Real ...│
│ conteúdo da aba ↕ │
└───────────────────┘
```

- A altura útil é `100dvh` menos o header global de `h-16` (`src/app/components/header.tsx:11`).
- **Acima da cena:** "Tópico N de M" pequeno e o título do tópico numa linha, truncado.
- **Sobre a cena:** só a pílula **Total** e o botão Pausar (ícone). A legenda some.
- **Topo da aba Passo:** as tags (min, nível, passos), a descrição e o "Ajuda ter lido", numa faixa compacta. A lista completa de métricas fica na aba Passo, abaixo do "o que mudou".
- Os passos viram `← N / total →`.
- As pílulas de rótulo ficam maiores, para o texto não ficar ilegível com a escala da cena.

## Painel de abas

As abas, em ordem: **Passo · Código · Mundo real · Trade-offs · Quiz · Aprofundar**.

| Aba | Conteúdo | Origem hoje |
| --- | --- | --- |
| Passo | No passo 1, o **Gancho** (selo "Problema") antes do texto. Depois: título e texto do passo, "o que mudou" e **Você vai aprender** (os objetivos, com check nos que já foram alcançados) | `Gancho`, `cena.passos`, `Objetivos` |
| Código | `Codigo` com as abas de linguagem | `codigo-em-abas.tsx` |
| Mundo real | `MundoReal` | TSX do tópico |
| Trade-offs | `TradeOffs` | TSX do tópico |
| Quiz | `Questionario` | `questionario.tsx` |
| Aprofundar | `ResourceCard`s e o link **Próximo tópico** | `recursos`, `proximoTopico` |

- A aba aberta começa em Passo e não vai para a URL (decisão do builder, veja abaixo).
- Clicar num objetivo leva a cena ao passo dele e abre a aba Passo.
- No último passo, o botão "Próximo" vira **"Próximo tópico: <título>"**. Sem próximo tópico, ele fica desabilitado.
- "Ajuda ter lido" fica no cabeçalho, numa linha pequena abaixo da descrição.
- Os controles de passo (Voltar e Próximo) ficam no rodapé do painel no desktop e na faixa `← N/total →` no celular.

## Cena isométrica

### Schema

A `Entidade` troca `x`/`y` em pixels por uma posição na grade isométrica:

```ts
// antes
navegador: { rotulo: 'Navegador', tipo: 'cliente', x: 70, y: 220 }
// depois
navegador: { rotulo: 'Navegador', tipo: 'cliente', g: [0, 4.5] }
```

- `g: [gx, gy]` são unidades da grade. A projeção é `x = (gx − gy)·cos30°·U` e `y = (gx + gy)·sen30°·U`.
- Conexões entre vizinhos devem ficar alinhadas a um eixo da grade (mesmo `gx` ou mesmo `gy`), para o traço seguir a grade, como no protótipo. O motor não obriga isso.
- Os rótulos das entidades não mudam. A migração das cenas só troca `x`/`y` por `g`.
- `Passo` não muda: `visiveis`, `fluxos`, `rotulos`, `metricas`.
- O `Fluxo` ganha `resposta?: true` (veja "Requisição e resposta").
- O `viewBox` é calculado a partir das entidades da cena (bounding box mais margem), e não mais fixo em 480×300.

### Requisição e resposta

Cada trecho de um fluxo é **requisição** (pacote âmbar) ou **resposta** (pacote verde):

1. Um trecho que refaz ao contrário um trecho já percorrido na mesma rota é resposta. Em `['cliente', 'api', 'pagamento', 'api', 'cliente']`, os trechos ficam âmbar, âmbar, verde e verde.
2. Com `idaEVolta`, a volta inteira é resposta (como hoje).
3. Com `resposta: true`, a rota inteira é resposta. Hoje só duas cenas precisam disso: `system-design-como-uma-requisicao-viaja.ts:180` (`servidor → balanceador → navegador`) e `system-design-assincrono.ts:149` (`api → cliente`).
4. Todo outro trecho é requisição.

A regra fica numa função pura em `lib/system-design-cena.ts`. O repo não tem runner de testes; os 4 casos são conferidos nos passos das cenas reais.

### Catálogo de formas por `TipoEntidade`

| Tipo | Forma | Cor da face |
| --- | --- | --- |
| `cliente` | laptop sobre uma base | creme |
| `dns` | prisma hexagonal com globo no topo | âmbar |
| `balanceador` | cubo baixo com ícone de distribuir no topo | ciano |
| `servidor` | cubo alto com gavetas na face | azul |
| `servico` | cubo médio | azul-acinzentado |
| `banco` | cilindro com faixas | verde |
| `fila` | caixa comprida com divisórias | âmbar escuro |
| `worker` | cubo com engrenagem | lilás |

Todas as formas usam contorno escuro, três tons por face (topo, esquerda, direita) e uma base losangular translúcida no chão. A pílula com o `rotulo` da entidade fica embaixo e a pílula do `rotulos[id]` do passo, em destaque, fica em cima.

### Animação

| O quê | Como | Tempo e curva |
| --- | --- | --- |
| Mudar de passo | Timeline com um label por passo; Avançar e Voltar usam `tweenTo(label)` | — |
| Nó entrando | Desce cerca de 16 px com fade de 0 a 1 | 0,4 s, ease-out |
| Pílulas | Entram logo depois do nó (stagger) | 0,25 s, ease-out |
| Conexão entrando | Traço desenhado da origem ao destino (`stroke-dashoffset`) | 0,4 s, ease-out |
| Nó saindo | Fade e desce 8 px | 0,25 s, ease-out |
| Pacote | Anda pelo traço da conexão (`getPointAtLength`); para um instante no nó; o nó "pula" 4 px e solta um eco | velocidade constante, em loop no passo |
| Cor do pacote | Requisição âmbar, resposta verde | — |
| Conexões fora do passo | Esmaecidas e tracejadas | transição de cor no Tailwind |
| Métricas | O número sobe contando até o novo valor | 0,4 s |
| Primeira carga, teclado e reduced motion | `seek(label)`, sem animar | — |

- **Pausar e Retomar** param os pacotes em loop (WCAG 2.2.2, Pause, Stop, Hide). A tecla Espaço faz o mesmo com a cena em foco.
- **Reduced motion:** o passo aparece no estado final, sem pacotes e com setas estáticas nas conexões ativas (decisão 5 do motor, mantida).
- As armadilhas da timeline da spec do motor (espaçador antes do label, cálculo do passo pelo `window.location`) continuam valendo.

## Comportamento esperado

- Dado que abro um tópico em 1440×900, então vejo cabeçalho, cena, passos e painel numa tela, sem barra de rolagem vertical na página.
- Dado que abro um tópico em 390×844, então vejo a cena em cima, `← 1 / N →` e as abas embaixo, sem rolagem da página.
- Dado que a aba Código tem mais conteúdo que a altura do painel, então só o painel rola.
- Dado que estou no tópico no desktop, então não há sidebar fixa, e o botão "Módulos" abre o accordion de módulos num drawer.
- Dado que clico em Próximo, então os nós novos descem com fade, as conexões novas se desenham, as métricas sobem contando e a URL vira `?passo=N+1`.
- Dado que clico em Voltar, então a timeline volta ao label anterior e os nós que entraram saem.
- Dado que abro `?passo=5`, então a cena aparece parada no passo 5, sem animar a entrada.
- Dado um passo com `fluxos`, então o pacote âmbar vai pela rota, o nó de destino pula e solta um eco, e, se `idaEVolta`, o pacote verde volta.
- Dado que clico em Pausar, então os pacotes param onde estão; Retomar continua dali.
- Dado `prefers-reduced-motion: reduce`, então cada passo aparece completo e parado, com setas e sem pacotes.
- Dado o passo "A resposta volta" (`resposta: true`), então o pacote é verde.
- Dado a rota `cliente → api → pagamento → api → cliente`, então os dois primeiros trechos são âmbar e os dois últimos verdes.
- Dado 390×844 no passo com 7 métricas, então só "Total" aparece sobre a cena, e as 7 estão na aba Passo.
- Dado que estou no passo 1, então a aba Passo mostra o Gancho com o selo "Problema" antes do texto.
- Dado que clico num objetivo, então a cena vai ao passo dele e a aba Passo fica aberta.
- Dado que chego ao último passo, então o tópico é marcado como lido e o botão vira "Próximo tópico: …".
- Dado que troco de tópico, então a aba volta a Passo, a linguagem do código volta a Pseudocódigo e o quiz recomeça.
- Dado uma entidade com id errado num passo, então o `tsc` quebra (como hoje).

## Decisões do autor

- O isométrico ilustrado é a linguagem visual da cena.
- A página não rola, no desktop e no celular.
- As abas ficam no painel direito.
- No tópico, a sidebar vira um drawer aberto por botão.
- No celular a página também é fixa, com as abas embaixo.
- No celular, acima da cena só ficam o título e "Tópico N de M"; sobre ela, só Total e Pausar; o resto do cabeçalho e as métricas vão para a aba Passo.
- Resposta = trecho que refaz um trecho ao contrário, mais `resposta?: true` no `Fluxo`.
- Abordagem A.

## Decisões de quem implementa (o autor pode corrigir)

- O Gancho aparece na aba Passo só no passo 1; os Objetivos viram "Você vai aprender".
- O "Próximo tópico" fica no botão do último passo e na aba Aprofundar.
- O botão Pausar e a tecla Espaço.
- A aba aberta não vai para a URL.
- Os tempos e curvas da tabela de animação.
- As formas e cores de `servico`, `fila` e `worker`, que o protótipo não desenhou.
- Os rótulos das entidades não mudam na migração.
- A contagem das métricas lê o número de dentro da string; um valor sem número simples (`≈ 5,1 s`, troca de `ms` para `s`) troca direto, sem contar.
- Clicar num objetivo ou numa bolinha de passo distante salta direto (`seek`), sem passar pelos passos do meio.

## Fica para quem implementa

- A largura exata do painel e os breakpoints intermediários (`md`).
- Os nomes curtos dos passos na linha de bolinhas. Hoje deriva do `id`; um campo `curto` opcional no `Passo` é aceitável se o `id` não servir.
- As coordenadas `g` das 4 cenas existentes.

## Specs afetadas

- `2026-12-01-system-design-anatomia-do-topico.md`: a decisão 1 (blocos em sequência) e o diagrama passam a ser as abas desta spec. A decisão 3 (a aba de linguagem vale para a página inteira) continua.
- `2026-12-01-system-design-motor-de-cena.md`: a decisão 2 (`viewBox` 480×300, nó 96×40) passa a ser a grade isométrica, a 6 (controles abaixo do SVG) passa ao painel e à faixa de passos, e a 7 (layout 3:2) passa ao layout desta spec.

## Onde vai ficar

`src/features/system-design/pages/system-design-topico.tsx` (layout em palco), `components/{cena,formas-isometricas,metricas-cena,linha-de-passos,painel-topico,aba-passo,objetivos}.tsx`, `hooks/use-cena-motion.ts`, `lib/system-design-cena.ts` (projeção, `viewBox`), `types/system-design.ts` (`Entidade.g`), as 4 cenas em `data/`, `src/app/App.tsx` (`LayoutSystemDesign`, sem sidebar fixa) e `src/app/components/sidebar/sidebar-drawer.tsx` (prop `emTodaLargura`, gatilho do drawer no desktop).
