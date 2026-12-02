---
title: Recursos e Artigos
status: shipped
date: 2026-03-04
personas: [iniciante, um-passo-a-frente]
rotas: [/recursos, /artigos]
---

# Recursos e Artigos

## Problema

Parte do que ajuda quem começa não é de uma tecnologia específica: roadmaps, ferramentas, plataformas e pessoas que vale acompanhar.

## O que faz

- `/recursos`: trilhas, roadmaps, ferramentas e plataformas para complementar os estudos.
- `/artigos`: artigos técnicos e perfis de devs para acompanhar.

## O que não faz

- Não agrega feed nem busca conteúdo em runtime. A lista é curada à mão em dado TS.

## Onde está

`src/data/resources.ts`, `src/features/resources/data/resources-sections.ts`, `src/features/articles/data/articles-sections.ts`, `src/features/resources/pages/resources.tsx`, `src/features/articles/pages/articles.tsx`.
