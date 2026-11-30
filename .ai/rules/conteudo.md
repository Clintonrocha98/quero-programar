---
paths:
  - 'src/data/recursos.ts'
  - 'src/data/tecnologias.ts'
  - 'src/data/4noobs.ts'
  - 'src/data/seo.json'
  - 'src/data/navigation.ts'
  - 'src/types/conteudo.ts'
  - 'src/features/*/data/**'
  - 'src/features/*/components/paginas/**'
  - 'src/features/plano-de-estudos/components/**'
  - 'scripts/**'
---

# Conteúdo e SEO

O conteúdo é dado TS e componentes TSX. O `tsc` valida todo o conteúdo: um id, um tipo ou um nível errado quebra o build. A decisão está em `.product/decisions/0001-conteudo-em-ts-sem-mdx.md`.

```text
src/data/
├── recursos.ts                catálogo: todo recurso, uma vez, indexado por id
├── tecnologias.ts             registro das tecnologias (título, descrição, cor)
└── 4noobs.ts                  registro das categorias 4Noobs
src/types/conteudo.ts          Recurso, TipoMaterial, Secao, Bloco
src/components/catalogo-secoes.tsx   renderiza um Secao[]
src/features/
├── tecnologias/data/tecnologias-<id>.ts     seções de cada tecnologia
├── 4noobs/data/4noobs-<id>.ts               seções de cada categoria
├── recursos/data/recursos-secoes.ts
├── artigos/data/artigos-secoes.ts
├── mentoria/components/paginas/mentoria-<id>.tsx   narrativa
├── mentoria/data/mentoria-paginas.ts               id → título, descrição, componente
└── plano-de-estudos/components/plano-de-estudos-conteudo.tsx
```

## Recurso

- Todo link externo é um recurso de `src/data/recursos.ts`. Antes de criar um, procure a URL no arquivo: o recurso pode já existir.
- O id é kebab-case. Para a raiz de um repositório do GitHub, o id é o nome do repositório (`css4noobs`); senão, é o título (`mdn-javascript`).
- A URL de um repositório do GitHub é a raiz canônica, sem `?tab=`, `#âncora` nem barra final.
- O `tipo` é um valor de `TipoMaterial` (`src/types/conteudo.ts`). Um tipo novo entra no union e no mapa de cores de `src/components/resource-card.tsx`.
- A página referencia o id. Para mudar o texto no contexto da página, use `{ recurso: 'css4noobs', titulo: 'CSS', porque: '...' }`. A `url`, o `tipo` e o `autor` nunca mudam por página.

## Página de catálogo

- Uma página de catálogo é um `Secao[]`: `titulo`, `nivel` opcional, `intro` opcional e `blocos`. Um bloco é `{ recursos: [...] }` ou `{ dica: 'tip', texto: '...' }`.
- O texto de `intro` e de `dica` não tem marcação. Se uma página precisar de negrito, link ou lista, ela vira TSX.
- Uma tecnologia ou categoria nova entra no registro (`src/data/tecnologias.ts` ou `src/data/4noobs.ts`), ganha o arquivo de seções e entra no mapa `tecnologias-secoes.ts` ou `4noobs-secoes.ts`. O `Record<IdTecnologia, Secao[]>` quebra o `tsc` se faltar o mapa.

## Narrativa

- Prosa com componentes no meio é TSX, na feature. Um parágrafo é `<p>`, um título é `<h2>` ou `<h3>`, uma lista é `<ul>` ou `<ol>`.
- O texto de um `Callout` e de um card fica dentro de `<p>`, como o resto da prosa.
- Um link interno usa `<Link to>` do React Router. Um link externo no meio do texto usa `<a href>`.
- No JSX, o espaço antes de uma tag na quebra de linha precisa de `{' '}`, e `>`, `{` e `}` no texto precisam de escape (`{'>'}`).

## Texto

- Conteúdo em pt-BR, para quem está começando: frase curta, termo técnico explicado na primeira vez que aparece.
- Um link externo para estudo é um `ResourceCard`, não um link solto no meio do parágrafo.

## SEO

O build gera um HTML por rota com as meta tags (`scripts/gerar-html.mjs`) e uma imagem Open Graph por rota (`scripts/gerar-og.mjs`). As fontes de metadados são:

- Rota de tecnologia ou de 4Noobs: o registro em `src/data/tecnologias.ts` ou `src/data/4noobs.ts`. Nenhuma ação extra.
- Rota fixa: uma entrada em `src/data/seo.json` com `titulo`, `descricao` e `secao`. Uma rota fixa nova sem entrada aqui sai sem meta tags.

- `scripts/lib/rotas-seo.mjs` importa os registros no Node, sem o alias `@/`. O registro só tem dado e `import type`; um import de valor quebra o `build:seo` com `ERR_MODULE_NOT_FOUND`.
- Numa rota fixa, o texto da tela e o do `seo.json` podem diferir. O de busca se explica sozinho, porque aparece fora do site.
- `descricao` tem uma frase ou duas e diz o que a pessoa encontra na página.
- Uma mudança de rota (nova, renomeada, removida) muda, na mesma edição, `src/app/App.tsx`, `src/data/navigation.ts` e a fonte de SEO dela.
- Depois de mexer em SEO, rode `pnpm build` e confira o HTML gerado em `dist/<rota>.html`.
