---
paths:
  - 'src/data/resources.ts'
  - 'src/data/technologies.ts'
  - 'src/data/4noobs.ts'
  - 'src/data/seo.json'
  - 'src/data/navigation.ts'
  - 'src/types/content.ts'
  - 'src/features/*/data/**'
  - 'src/features/*/components/content/**'
  - 'src/features/study-plan/components/**'
  - 'scripts/**'
---

# Conteúdo e SEO

O conteúdo é dado TS e componentes TSX. O `tsc` valida todo o conteúdo: um id, um tipo ou um nível errado quebra o build. A decisão está em `.product/decisions/0001-conteudo-em-ts-sem-mdx.md`.

```text
src/data/
├── resources.ts               catálogo: todo recurso, uma vez, indexado por id
├── technologies.ts            registro das tecnologias (título, descrição, cor)
└── 4noobs.ts                  registro das categorias 4Noobs
src/types/content.ts          Resource, MaterialKind, Section, Block
src/components/section-catalog.tsx   renderiza um Section[]
src/features/
├── technologies/data/technologies-<id>.ts   seções de cada tecnologia
├── 4noobs/data/4noobs-<id>.ts               seções de cada categoria
├── resources/data/resources-sections.ts
├── articles/data/articles-sections.ts
├── mentoring/components/content/mentoring-<id>.tsx   narrativa
├── mentoring/data/mentoring-pages.ts                 id da URL → título, descrição, componente
└── study-plan/components/study-plan-content.tsx
```

## Recurso

- Todo link externo é um recurso de `src/data/resources.ts`. Antes de criar um, procure a URL no arquivo: o recurso pode já existir.
- O id é kebab-case. Para a raiz de um repositório do GitHub, o id é o nome do repositório (`css4noobs`); senão, é o título (`mdn-javascript`).
- A URL de um repositório do GitHub é a raiz canônica, sem `?tab=`, `#âncora` nem barra final.
- O `kind` é um valor de `MaterialKind` (`src/types/content.ts`). Os valores ficam em pt-BR porque a tag do card mostra o valor como está. Um tipo novo entra no union e no mapa de cores de `src/components/resource-card.tsx`.
- A página referencia o id. Para mudar o texto no contexto da página, use `{ resource: 'css4noobs', title: 'CSS', why: '...' }`. A `url`, o `kind` e o `author` nunca mudam por página.

## Página de catálogo

- Uma página de catálogo é um `Section[]`: `title`, `level` opcional, `intro` opcional e `blocks`. Um bloco é `{ resources: [...] }` ou `{ tip: 'tip', text: '...' }`.
- O texto de `intro` e de `tip` não tem marcação. Se uma página precisar de negrito, link ou lista, ela vira TSX.
- Uma tecnologia ou categoria nova entra no registro (`src/data/technologies.ts` ou `src/data/4noobs.ts`), ganha o arquivo de seções e entra no mapa `technologies-sections.ts` ou `4noobs-sections.ts`. O `Record<TechnologyId, Section[]>` quebra o `tsc` se faltar o mapa.

## Narrativa

- Prosa com componentes no meio é TSX, na feature. Um parágrafo é `<p>`, um título é `<h2>` ou `<h3>`, uma lista é `<ul>` ou `<ol>`.
- O texto de um `Callout` e de um card fica dentro de `<p>`, como o resto da prosa.
- Um link interno usa `<Link to>` do React Router. Um link externo no meio do texto usa `<a href>`.
- No JSX, o espaço antes de uma tag na quebra de linha precisa de `{' '}`, e `>`, `{` e `}` no texto precisam de escape (`{'>'}`).

## Arco dos passos (system design)

Os passos de um tópico de system design (`src/features/system-design/data/system-design-<slug>.ts`) contam um arco: o começo explica, o fim mostra casos reais e como resolver. O `defineScene` confere a ordem dos `kind` no `tsc`. A spec fica em `.product/specs/2026-12-02-system-design-arco-dos-passos.md`.

```text
context+ → technique* → (problem solution?)* → summary
```

| `kind` | O passo | Pode vir depois de |
| --- | --- | --- |
| `context` | O cenário concreto que motiva o tópico (a loja, o pico, o spinner). O primeiro passo é sempre um. | início, `context` |
| `technique` | Um conceito, com o termo canônico definido no texto. | `context`, `technique` |
| `problem` | Um caso real que quebra ou fica lento. O título começa com "Caso:". | `context`, `technique`, `problem`, `solution` |
| `solution` | Como resolver o problema anterior. É opcional, e só vem logo depois de um `problem`. | `problem` |
| `summary` | O fecho. É sempre o último, e só um. | qualquer um |

- Quando a ordem está errada, o `tsc` pede a propriedade `arcError`, e a mensagem diz o motivo: `step 5: 'solution' cannot come after 'technique'`, `the first step must be a context` ou `the last step must be a summary`. Corrija a ordem ou o `kind`; nunca adicione `arcError`.
- O `context` retoma o tópico anterior quando há ligação ("No checkout do tópico anterior…"). Um `problem` retoma o cenário do `context` ("São os 5 s das 20h05").

### Balão

O `callout` é opcional, no máximo um por passo, e não existe no `summary`.

- `good-to-know`: um fato prático ao lado do passo (um nome de ferramenta, um comando, uma prática de mercado). O passo se entende sem ele.
- `key-idea`: a lição que o passo ensina, numa frase que a pessoa leva para outro contexto.
- Use o balão em parte dos passos, não em todos.

### Resumo

- `title` e `text` são obrigatórios: o texto diz, em duas frases, o que o tópico mostrou.
- `blocks` é opcional e segue a forma do conteúdo, sem ser um modelo fixo:
  - `checklist` para regras que a pessoa leva (2 pontos ou mais);
  - `comparison` para duas a quatro opções lado a lado. Cada linha tem um valor por coluna, e o `tsc` confere o número.
- `upNext` é uma frase que puxa o próximo tópico, e o link vem de `nextTopic`. O último tópico publicado não tem `upNext`.

### Cena

- As pílulas de `labels` acumulam: um número que apareceu num passo continua nos passos seguintes, até mudar. Assim, o diagrama mostra o estado inteiro, como as métricas.
- O tempo de rede fica na linha (id da conexão em `labels`); o trabalho fica no nó.
- O tom marca o arco: `{ text, tone: 'alert' }` (vermelho, e o nó ganha contorno vermelho) mostra o que quebrou num `problem`; `tone: 'ok'` (verde) mostra o que a `solution` resolveu. O texto sem tom é neutro.
- Para o número contar de um passo ao outro, mantenha o texto em volta igual e escreva o número sem separador: `SELECT 400 ms` → `SELECT 25 ms`, `4000 ms`, não `4.000 ms`. Um texto diferente troca a pílula num crossfade.
- `positions` muda o lugar de um nó num passo, e a cena desliza até lá: o servidor que fica longe, o serviço que sai do caminho. Use quando a distância é o conteúdo.

## Texto

- Conteúdo em pt-BR, para quem está começando: frase curta, termo técnico explicado na primeira vez que aparece.
- Um link externo para estudo é um `ResourceCard`, não um link solto no meio do parágrafo.

## SEO

O build gera um HTML por rota com as meta tags (`scripts/generate-html.mjs`) e uma imagem Open Graph por rota (`scripts/generate-og.mjs`). As fontes de metadados são:

- Rota de tecnologia ou de 4Noobs: o registro em `src/data/technologies.ts` ou `src/data/4noobs.ts`. Nenhuma ação extra.
- Rota fixa: uma entrada em `src/data/seo.json` com `title`, `description` e `section`. Uma rota fixa nova sem entrada aqui sai sem meta tags.

- `scripts/lib/seo-routes.mjs` importa os registros no Node, sem o alias `@/`. O registro só tem dado e `import type`; um import de valor quebra o `build:seo` com `ERR_MODULE_NOT_FOUND`.
- Numa rota fixa, o texto da tela e o do `seo.json` podem diferir. O de busca se explica sozinho, porque aparece fora do site.
- `description` tem uma frase ou duas e diz o que a pessoa encontra na página.
- Uma mudança de rota (nova, renomeada, removida) muda, na mesma edição, `src/app/App.tsx`, `src/data/navigation.ts` e a fonte de SEO dela.
- Depois de mexer em SEO, rode `pnpm build` e confira o HTML gerado em `dist/<rota>.html`.
