---
title: Conteúdo em TS e TSX, sem MDX
status: aceita
date: 2026-11-30
issue: 7
substitui: .product/CONTEXT.md, decisão "O conteúdo é MDX versionado no repo, não um CMS"
---

# 0001 — Conteúdo em TS e TSX, sem MDX

## Contexto

O MDX entrou para facilitar a edição de links e textos à mão. Hoje quem edita o conteúdo é a IA, e o MDX não valida nada do que ela escreve:

- O `tsc` não checava nenhum arquivo `.mdx`. Uma prop errada passava no build.
- O tipo de material era `string`: `type="cursos"` passava.
- 13 URLs estavam copiadas em mais de um arquivo, com título e tipo diferentes entre as cópias.

A essência da decisão antiga continua: o conteúdo é versionado no repo, sem CMS, e a contribuição é por PR. Muda só o formato.

## Decisão

- **Catálogo central.** Todo recurso fica uma vez em `src/data/recursos.ts`, indexado por id. A página referencia o id. Ela pode trocar o `titulo` e o `porque` para o contexto dela; a `url`, o `tipo` e o `autor` vêm sempre do catálogo.
- **Página de catálogo é dado.** Tecnologias, 4Noobs, recursos e artigos são um `Secao[]` (título, nível, introdução, grupos de recursos e dicas), renderizado por `CatalogoSecoes`. O texto do catálogo não tem marcação.
- **Narrativa é TSX.** A mentoria e o plano de estudos são componentes TSX na feature. A prosa fica no componente, não em string dentro de dado.
- **O script de SEO importa registros TS.** `src/data/tecnologias.ts` e `src/data/4noobs.ts` só têm dado e `import type`, porque o Node os importa sem o alias `@/`. Um import de valor quebra o `build:seo` com `ERR_MODULE_NOT_FOUND`.
- **Dois textos por rota fixa.** O título e a descrição da tela ficam na página ou no registro da feature; os de busca ficam em `src/data/seo.json`. A diferença entre os dois é permitida.
- **Os tipos de material são um union** em `src/types/conteudo.ts`, com os 15 valores que o conteúdo usa.

## Consequências

- Um erro de digitação em id, tipo, nível ou dica quebra o `tsc` e aponta o arquivo e a linha.
- Corrigir um link é mudar uma linha em `src/data/recursos.ts`.
- Escrever prosa em TSX pede cuidado com o JSX: o espaço antes de uma tag na quebra de linha precisa de `{' '}`, e `>`, `{` e `}` no texto precisam de escape.
- Um link interno na narrativa usa `<Link>` do React Router, não `<a>`.
