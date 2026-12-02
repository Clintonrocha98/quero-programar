---
title: System design — funcionamento da seção
status: draft
date: 2026-12-01
issue: 3
personas: [iniciante, um-passo-a-frente]
rotas: [/system-design, /system-design/:topico]
decisoes: [0001, 0002]
---

# System design — funcionamento da seção

## Problema

O QueroProgramar ganha uma seção de **system design**: o desenho de como as partes de um sistema (servidores, banco, cache, filas) se conectam para aguentar carga e falha. Ela ensina com cenas passo a passo, código e questionário, e serve dois públicos: quem se prepara para entrevista ou teste técnico e quem estuda sozinho.

Esta spec define **como a seção funciona**: rotas, layouts, navegação, visões do catálogo, registro e SEO. O conteúdo fica na #4, a anatomia do tópico na #5 e o motor de cena na #6.

## Contexto

- Hoje todas as rotas ficam dentro de um único `<AppLayout>` (`src/app/App.tsx:35-66`). O layout tem a sidebar QP, o drawer mobile e o footer (`src/app/components/layout/app-layout.tsx:20-41`).
- A sidebar QP é escrita à mão em `src/data/navigation.ts`.
- O SEO lê registros TS puros: `scripts/lib/rotas-seo.mjs:3-4,49-61` importa `src/data/tecnologias.ts` e `src/data/4noobs.ts`. `scripts/gerar-og.mjs` e `scripts/gerar-html.mjs` só dependem de `listarRotas()`.
- Nenhuma página usa query string para estado de UI hoje.

## Decisões

1. **Piso de conhecimento.** A seção assume que a pessoa já escreveu um programa simples e já consumiu uma API web. Esta é uma exceção à `STRATEGY.md`, registrada na decisão [0002](../decisions/0002-system-design-assume-o-basico.md).
2. **Progresso de leitura, sem trilha obrigatória.** Cada tópico é uma página solta. "Ajuda ter lido" e "Próximo" são sugestões, nunca bloqueiam a leitura. Um tópico fica lido quando a cena chega ao último passo, por qualquer caminho (botão, teclado ou `?passo=N`). Os slugs lidos ficam no `localStorage`, na chave `qp:system-design-lidos:v1`. Não há como desmarcar. O questionário não salva resultado.
3. **Duas áreas com layouts diferentes.**
   - `/system-design` é a **apresentação**, no layout QP. A sidebar QP tem um único item "System Design" que aponta para ela.
   - `/system-design/:topico` é a **área de estudo**, num layout próprio. O slug do tópico é em pt-BR (`como-uma-requisicao-viaja`).
4. **Apresentação.** Ela mostra o piso, os níveis dos tópicos, o público e o perfil de quem estuda cada nível, e tem **um link por nível**. O link aponta para o primeiro tópico daquele nível, calculado pelo registro. Um nível sem tópico publicado aparece sem link.
5. **Layout próprio.** Ele tem o mesmo esqueleto do `AppLayout`: uma sidebar fixa no desktop e um drawer no mobile. A sidebar QP dá lugar à sidebar própria. No topo dela ficam "← QueroProgramar" (`/`) e "Sobre a seção" (`/system-design`). A paleta é `metal-*`, o conteúdo usa a largura ampla e não há footer QP.
6. **Um agrupamento só: o módulo.** A sidebar própria lista os módulos numerados na ordem do registro (`01. Fundamentos`), cada um com uma pasta de cor própria:
   - accordion com um módulo aberto por vez; o módulo do tópico ativo abre ao entrar e ao navegar para outro módulo;
   - o contador mostra lidos/publicados (`1/4`); um módulo sem tópico publicado mostra "em breve";
   - dentro do módulo, os publicados vêm primeiro, com ✓ quando lidos, e depois os planejados, sem link;
   - um módulo sem tópico nenhum, nem planejado, aparece apagado e não abre.
7. **Tópicos planejados no registro.** A lista `topicosPlanejadosSystemDesign` guarda título e módulo de cada tópico ainda não publicado. Ao publicar, o tópico sai dela e entra em `topicosSystemDesign`. O planejado não tem rota nem SEO.
8. **Registro único em `src/data/system-design.ts`**, indexado por slug. Ele guarda tópicos publicados, tópicos planejados, módulos e níveis, só com dado e `import type`, porque o Node o importa sem o alias `@/` (decisão [0001](../decisions/0001-conteudo-em-ts-sem-mdx.md)). A cena, o questionário, o código e a prosa TSX ficam em `src/features/system-design/` e são localizados pelo slug.
9. **Metadados do tópico:** `titulo`, `descricao`, `modulo` (um), `nivel` (um) e `antes` (vários slugs, opcional).
10. **"Próximo" é calculado.** Ele segue a ordem do registro dentro do módulo. No último tópico de um módulo, aponta para o primeiro tópico do módulo seguinte. No último tópico de todos, não aparece. Não há campo `proximo`.
11. **SEO.** `rotas-seo.mjs` ganha uma rota por tópico (`secao: 'System Design'`), então cada tópico tem HTML pré-gerado e imagem OG. `/system-design` entra em `src/data/seo.json`.

```
sidebar QP ─▶ System Design (um link)
                 │
                 ▼
/system-design ─────────── layout QP (AppLayout)
  apresentação: piso, níveis, público, perfil
  um link por nível ─▶ 1º tópico do nível
                 │
                 ▼
/system-design/:topico ─── layout próprio
  sidebar própria: ← QueroProgramar · Sobre a seção
                   01..09 módulos em accordion · ✓ lido · lidos/publicados
  tópico: "Ajuda ter lido" (antes) · conteúdo · Próximo (calculado)

src/data/system-design.ts ── fonte única (Node lê: só dado + import type)
  ├─▶ rotas-seo.mjs (HTML + OG por tópico)
  └─▶ sidebar própria, apresentação, antes/próximo
src/features/system-design/ ── cena, questionário, código, prosa TSX
```

## Antes e depois

Rotas (`src/app/App.tsx`):

```tsx
// antes: um layout envolve todas as rotas
<AppLayout largura={largura} rodape={!ehHome}>
  <Routes>
    ...
    <Route path="/mentoria/:pagina" element={<MentoriaPagina />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
</AppLayout>

// depois: dois layout routes
<Routes>
  <Route element={<LayoutQueroProgramar />}>
    ...
    <Route path="/system-design" element={<SystemDesignApresentacao />} />
    <Route path="*" element={<NotFound />} />
  </Route>
  <Route element={<SystemDesignLayout />}>
    <Route path="/system-design/:topico" element={<SystemDesignTopico />} />
  </Route>
</Routes>
```

Sidebar QP (`src/data/navigation.ts`), um item novo e sem filhos:

```ts
{ id: 'system-design', label: 'System Design', icon: '...', badge: 'Novo', href: '/system-design' }
```

Registro (`src/data/system-design.ts`):

```ts
// scripts/lib/rotas-seo.mjs importa este arquivo no Node, sem o alias @/. Use só dado e `import type`.
export const topicosSystemDesign = {
  'como-uma-requisicao-viaja': {
    titulo: 'Como uma requisição viaja',
    descricao: '...',
    modulo: 'fundamentos',
    nivel: 'iniciante',
  },
} satisfies Record<string, TopicoSystemDesign>
```

SEO (`scripts/lib/rotas-seo.mjs`):

```js
const rotasSystemDesign = Object.entries(topicosSystemDesign).map(([slug, topico]) => ({
  caminho: `/system-design/${slug}`,
  titulo: topico.titulo,
  descricao: topico.descricao,
  secao: 'System Design',
}))
```

## Comportamento esperado

**Entrada pela sidebar QP**
- Dado que estou em qualquer página do QP, quando clico em "System Design" na sidebar, então abro `/system-design` no layout QP.

**Link por nível**
- Dado que o nível "iniciante" tem tópicos, quando clico no link dele na apresentação, então abro o primeiro tópico desse nível no layout próprio, com o módulo dele aberto na sidebar.
- Dado que um nível não tem tópico publicado, então a apresentação mostra a descrição dele sem link.

**Sidebar e progresso**
- Dado que abro `/system-design/sincrono`, então a sidebar mostra os 9 módulos e só "01. Fundamentos" está aberto, com "Síncrono" em destaque.
- Dado que Fundamentos está aberto, quando clico em "02. Escala", então Escala abre com os planejados sem link, e Fundamentos fecha.
- Dado que estou em Escala aberto, quando clico em "Próximo" e o próximo tópico é de outro módulo, então o módulo dele abre.
- Dado que avanço a cena de "Latência e throughput" até o último passo, então o tópico ganha ✓ na sidebar e o contador de Fundamentos sobe de `0/4` para `1/4`, sem recarregar a página.
- Dado que estou no passo 5 de 6, então o tópico ainda não está lido.
- Dado que fecho e reabro o navegador, então os tópicos lidos continuam com ✓.
- Dado que o `localStorage` tem um slug que não existe mais, então ele é ignorado e não conta no contador.
- Dado que "Arquitetura" não tem tópico publicado nem planejado, então ele aparece apagado, com "em breve", e não abre.

**Antes e próximo**
- Dado que o tópico tem `antes`, então ele mostra "Ajuda ter lido" com links, e a leitura não fica bloqueada.
- Dado que o tópico é o último do módulo Fundamentos e existe um módulo seguinte, então "Próximo" aponta para o primeiro tópico desse módulo.
- Dado que o tópico é o último do registro, então "Próximo" não aparece.

**Saída da área**
- Dado que estou num tópico, quando clico em "← QueroProgramar", então volto para `/`. Quando clico em "Sobre a seção", volto para `/system-design`.
- Dado que estou num tópico em 390×844, então a sidebar própria abre num drawer.

**SEO e compatibilidade**
- Dado que rodo `pnpm build`, então cada tópico do registro ganha HTML em `dist/system-design/<slug>.html` e uma imagem OG em `dist/og/system-design-<slug>.png`, e entra no `sitemap.xml`.
- Dado que um tópico ou um planejado usa um id de módulo que não existe, então o `tsc` falha no `pnpm build`.
- Dado que alguém cola um link antigo com `?visao=`, então o tópico abre e o parâmetro é ignorado.
- Dado que as outras rotas do QP já existem, então elas continuam no layout QP sem mudança visível.

## O que não faz

- Trilha com sequência obrigatória, desmarcar um tópico lido e sincronizar o progresso entre navegadores.
- Tradução da seção.
- Uma página por módulo, ou um índice dentro da área de estudo.

## Depende de

- #4: os módulos, os níveis e o texto de público e perfil da apresentação.
- #5: os campos de cena, questionário, código e recursos do tópico.
- #6: o motor de cena e o espaço que ela ocupa no layout próprio.

## Onde está

- Registro: `src/data/system-design.ts` (lido no Node por `scripts/lib/rotas-seo.mjs`).
- Rotas: dois layout routes em `src/app/App.tsx`. O layout próprio reaproveita o `AppLayout` com a prop `sidebar`, e o drawer mobile recebe a mesma sidebar.
- Apresentação: `src/features/system-design/pages/system-design-apresentacao.tsx`.
- Sidebar própria: `pages/system-design-sidebar.tsx` e `lib/system-design-catalogo.ts` (grupos, próximo, primeiro tópico por nível).
- Progresso: `lib/system-design-progresso.ts` (store no `localStorage`) e `hooks/use-topicos-lidos.ts`. A cena chama `aoTerminar` no último passo.
- SEO do cliente: `src/app/lib/seo.ts`.
