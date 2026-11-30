# Estrutura do frontend

O site é uma SPA React 18 + Vite + TypeScript, com conteúdo em MDX e estilo em Tailwind. Não há backend: todo o estado vive no navegador.

O código segue a arquitetura por feature. Uma **feature** é uma seção do site: um item de topo da navegação (`data/navigation.ts`). Todo o código de uma feature mora em `src/features/<slug>/`.

## Pastas de topo

| Pasta | Contém | Importa de |
| --- | --- | --- |
| `app/` | o shell: rotas (`App.tsx`), header, footer, layout, sidebar, `useSeo` | features (só `pages/`) e compartilhado |
| `features/<slug>/` | o código de uma seção: páginas, componentes, dados, regras | a própria feature e compartilhado |
| `components/`, `hooks/`, `lib/`, `types/` | o compartilhado: o que duas ou mais features usam, ou o que um MDX de `data/content/` usa | só compartilhado |
| `data/` | os registros centrais: `content/` (MDX e `index.ts`), `navigation.ts`, `seo.json`, `icons.ts` | só compartilhado (veja a exceção abaixo) |

```
src/
├── main.tsx
├── app/
│   ├── App.tsx              rotas (React Router), páginas pesadas com lazy()
│   ├── components/          header, footer, layout/, sidebar/
│   ├── contexts/ hooks/ lib/
├── features/
│   ├── curriculo/
│   ├── mentoria/
│   └── <slug>/
├── components/
│   ├── ui/                  kit base (Card, Tag, Skeleton, Breadcrumb, QuoteBlock)
│   └── *.tsx                componentes de conteúdo (ResourceCard, ContentSection, Callout)
├── hooks/                   use-<nome>.ts (motion, clipboard)
├── lib/                     utils (cn), gsap, animations
├── types/
└── data/
    ├── content/<secao>/     MDX, registrado em content/index.ts
    └── navigation.ts, seo.json, icons.ts
```

## Estrutura canônica da feature

A feature repete as pastas de `src/`. Crie uma pasta só quando a feature precisa dela.

```
features/<slug>/
├── pages/          um componente por rota; é a única entrada da feature
├── components/     componentes da feature
├── contexts/       createContext em <nome>-context.ts, Provider em <nome>-provider.tsx
├── data/           dados estáticos (<slug>-*.ts) e cenas
├── hooks/          use-<nome>.ts
├── lib/            funções puras (formatação, reducer, storage, validação)
└── types/          tipos da feature
```

- Nome de arquivo e pasta é kebab-case. Componente exportado é PascalCase.
- O arquivo mantém o slug da feature no nome (`lib/curriculo-reducer.ts`, `data/mentoria-roteiro.ts`). Assim o nome é único no projeto e a busca por nome acha um arquivo só.
- A feature não tem `index.ts` (barrel). Quem está fora importa o arquivo de `pages/` direto. Um barrel puxaria para o bundle principal o que o `lazy()` separa, como o `@react-pdf/renderer` do currículo.
- Uma página compõe componentes e lê dados. A regra de negócio vai para `lib/` (função pura) ou para um hook.

### Pastas planas ou subpastas por assunto

- **Pastas planas** são o padrão: `components/`, `lib/` e `data/` direto na raiz da feature.
- **Subpastas por assunto** ficam dentro de `components/` quando uma feature tem muitos componentes. Exemplo: `features/curriculo/components/{dicas,documento,inline,pdf}/`.
- Se uma feature crescer a ponto de cada assunto ter os seus `components/`, `lib/` e `data/`, ela agrupa por subdomínio (`features/<slug>/<assunto>/components/`). Hoje nenhuma feature precisa disso.

## Regras de dependência

```
app ──▶ features ──▶ compartilhado
```

- Uma feature não importa de outra feature. O que duas features usam vai para `components/`, `hooks/`, `lib/` ou `types/`.
- O compartilhado não importa de `app/` nem de feature.
- `app/` importa de uma feature só os arquivos de `pages/`.
- Importe pelo alias `@/` (`@/features/mentoria/lib/mentoria-roteiro`). O import relativo fica só entre arquivos da mesma pasta (`./papel`).

**Exceção até a remoção do MDX (#7):** o MDX de `data/content/<secao>/` é conteúdo de uma feature e pode importar os componentes dela. Ele mora fora da feature porque o script de SEO lê `src/data/content` (`scripts/lib/rotas-seo.mjs`). Hoje só `data/content/mentoria/` usa a exceção. Quando a #7 trocar o MDX por TSX e dado TS, o conteúdo entra na feature e a exceção sai daqui.

## Registrar uma feature nova

Na mesma mudança:

1. Crie `src/features/<slug>/pages/` com a página.
2. Registre a rota em `src/app/App.tsx`. Página pesada entra com `lazy()`.
3. Adicione o item em `src/data/navigation.ts`.
4. Adicione a entrada de SEO (veja `.ai/rules/conteudo-mdx.md`).

Os detalhes ficam em `.ai/rules/frontend.md` (React e visual) e `.ai/rules/conteudo-mdx.md` (conteúdo e SEO).
