# Estrutura do frontend

O site é uma SPA React 19 + Vite + TypeScript, com conteúdo em dado TS e TSX e estilo em Tailwind. Não há backend: todo o estado vive no navegador.

O código segue a arquitetura por feature. Uma **feature** é uma seção do site: um item de topo da navegação (`data/navigation.ts`). Todo o código de uma feature mora em `src/features/<slug>/`. O `<slug>` da pasta é em inglês (`resume`, `mentoring`); a rota da seção continua em pt-BR (`/guia/curriculo`, `/mentoria`).

## Pastas de topo

| Pasta | Contém | Importa de |
| --- | --- | --- |
| `app/` | o shell: rotas (`App.tsx`), header, footer, layout, sidebar, `useSeo` | features (só `pages/`) e compartilhado |
| `features/<slug>/` | o código de uma seção: páginas, componentes, dados, regras | a própria feature e compartilhado |
| `components/`, `hooks/`, `lib/`, `types/` | o compartilhado: o que duas ou mais features usam | só compartilhado |
| `data/` | os registros centrais: `recursos.ts`, `tecnologias.ts`, `4noobs.ts`, `navigation.ts`, `seo.json`, `icons.ts` | só compartilhado |

```
src/
├── main.tsx
├── app/
│   ├── App.tsx              rotas (React Router), páginas pesadas com lazy()
│   ├── components/          header, footer, layout/, sidebar/
│   ├── contexts/ hooks/ lib/
├── features/
│   ├── resume/
│   ├── mentoring/
│   └── <slug>/
├── components/
│   ├── ui/                  kit base (Card, Tag, Skeleton, Breadcrumb, QuoteBlock)
│   └── *.tsx                componentes de conteúdo (ResourceCard, ContentSection, Callout)
├── hooks/                   use-<nome>.ts (motion, clipboard)
├── lib/                     utils (cn), gsap, animations
├── types/
└── data/
    ├── resources.ts         catálogo de recursos
    ├── technologies.ts, 4noobs.ts   registros lidos também pelo script de SEO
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

- Nome de arquivo e pasta é kebab-case e em inglês. Componente exportado é PascalCase.
- O arquivo mantém o slug da feature no nome (`lib/resume-reducer.ts`, `data/mentoring-script.ts`). Assim o nome é único no projeto e a busca por nome acha um arquivo só.
- A feature não tem `index.ts` (barrel). Quem está fora importa o arquivo de `pages/` direto. Um barrel puxaria para o bundle principal o que o `lazy()` separa, como o `@react-pdf/renderer` do currículo.
- Uma página compõe componentes e lê dados. A regra de negócio vai para `lib/` (função pura) ou para um hook.

### Pastas planas ou subpastas por assunto

- **Pastas planas** são o padrão: `components/`, `lib/` e `data/` direto na raiz da feature.
- **Subpastas por assunto** ficam dentro de `components/` quando uma feature tem muitos componentes. Exemplo: `features/resume/components/{tips,document,inline,pdf}/`.
- Se uma feature crescer a ponto de cada assunto ter os seus `components/`, `lib/` e `data/`, ela agrupa por subdomínio (`features/<slug>/<assunto>/components/`). Hoje nenhuma feature precisa disso.

## Regras de dependência

```
app ──▶ features ──▶ compartilhado
```

- Uma feature não importa de outra feature. O que duas features usam vai para `components/`, `hooks/`, `lib/` ou `types/`.
- O compartilhado não importa de `app/` nem de feature.
- `app/` importa de uma feature só os arquivos de `pages/`.
- Importe pelo alias `@/` (`@/features/mentoring/lib/mentoring-script`). O import relativo fica só entre arquivos da mesma pasta (`./role`).

## Registrar uma feature nova

Na mesma mudança:

1. Crie `src/features/<slug>/pages/` com a página.
2. Registre a rota em `src/app/App.tsx`. Página pesada entra com `lazy()`.
3. Adicione o item em `src/data/navigation.ts`.
4. Adicione a entrada de SEO (veja `.ai/rules/conteudo.md`).

Os detalhes ficam em `.ai/rules/frontend.md` (React e visual) e `.ai/rules/conteudo.md` (conteúdo e SEO).
