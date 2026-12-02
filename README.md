# QueroProgramar

Uma plataforma web open-source projetada para guiar desenvolvedores iniciantes com trilhas de aprendizado, recursos curados e documentação técnica.

![Tech Stack](https://img.shields.io/badge/stack-React_18_|_Vite_|_TypeScript_|_Tailwind_v4-blue)

## Tech Stack

Este projeto utiliza uma arquitetura moderna focada em performance e experiência de desenvolvimento (DX).

- **Framework:** React 19 + Vite
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS (com configuração personalizada "Dark Metallic")
- **Conteúdo:** dado TS tipado e componentes TSX
- **Roteamento:** React Router v7
- **Ícones:** Lucide React
- **Gerenciador de Pacotes:** `pnpm`

## Começando

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/quero-programar.git
   cd quero-programar
   ```

2. **Instale as dependências:**
   ```bash
   pnpm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   pnpm dev
   ```

4. **Build para produção:**
   ```bash
   pnpm build
   ```

## Arquitetura do Projeto

O código é organizado por feature: cada seção do site mora em `src/features/<slug>/`.

```text
src/
├── app/                  # Shell: rotas (App.tsx), header, footer, layout, sidebar
├── features/             # Uma pasta por seção (curriculo/, mentoria/, tecnologias/...)
│   └── <slug>/           # pages/, components/, data/, lib/... da seção
├── components/
│   ├── ui/               # Componentes base reutilizáveis (Card, Tag, Skeleton...)
│   └── ...               # Componentes compartilhados (ResourceCard, TechnologyCard...)
├── hooks/                # Hooks compartilhados (motion, clipboard)
├── lib/                  # Utilitários (cn, gsap, animações)
├── types/                # Tipos compartilhados
└── data/
    ├── recursos.ts       # Catálogo de recursos (links externos)
    ├── tecnologias.ts    # Registro das tecnologias (também 4noobs.ts)
    └── navigation.ts     # Navegação lateral (e seo.json, icons.ts)
```

As regras de onde cada arquivo fica estão em [`.ai/guidelines/presentation/01-estrutura.md`](.ai/guidelines/presentation/01-estrutura.md).

## Design System "Grafite"

O projeto usa um tema escuro em tons de grafite, com cara de terminal.

- **Cores principais:** a escala `metal-100` a `metal-950` guarda os tons de grafite (fundo `#0e1116`, texto `#e8e3d8`). O nome `metal` ficou do tema anterior.
- **Ação principal:** `primary` é âmbar (`#f3c55b`). Use em botão de ação principal, cursor e item ativo da navegação.
- **Links e prompt:** `steel-blue-light` (`#7fa6dd`).
- **Acentos categóricos:** `cyan-accent`, `amber-accent`, `emerald-accent`, `rose-accent`.
- **Fontes:** Instrument Sans (`font-sans`, texto) e JetBrains Mono (`font-mono`, código e detalhes de terminal), via `@fontsource-variable`.
- **Markdown:** `@tailwindcss/typography` com o tema `prose-metal`.

## SEO e Compartilhamento

O site é uma SPA. Um crawler de rede social não executa JavaScript. Por isso o build gera um arquivo HTML por rota, com as meta tags já preenchidas.

O build executa três etapas:

```
vite build           →  dist/index.html + assets
generate-og.mjs      →  dist/og/<rota>.png     (uma imagem 1200x630 por rota)
generate-html.mjs    →  dist/<rota>.html       (meta tags por rota)
                        dist/sitemap.xml
                        dist/robots.txt
```

Os metadados vêm de duas fontes:

- `src/data/seo.json` define título, descrição e seção das rotas fixas.
- `src/data/technologies.ts` e `src/data/4noobs.ts` definem os metadados das rotas de tecnologia e de 4Noobs.

O componente `useSeo` (`src/app/hooks/use-seo.ts`) atualiza o título e as meta tags durante a navegação no cliente. O prerender atende o crawler. O hook atende o usuário.

### Como adicionar uma página ao SEO

- Rota de tecnologia ou de 4Noobs: nenhuma ação. O script lê o registro TS.
- Rota fixa nova: adicione uma entrada em `src/data/seo.json` com `titulo`, `descricao` e `secao`.

### Como trocar o domínio

Defina `VITE_SITE_URL` no arquivo `.env` ou no ambiente de build:

```bash
VITE_SITE_URL=https://seu-dominio.com.br pnpm build
```

O valor alimenta `og:url`, `og:image`, o canonical e o sitemap.

### Como regerar apenas as imagens

```bash
pnpm build:seo
```

O comando exige um `dist` existente. As fontes usadas pelas imagens ficam em `scripts/og/fonts`.

## Guia de Contribuição de Conteúdo

O conteúdo é dado TS e componentes TSX. O `tsc` valida tudo: um id de recurso, um tipo de material ou um nível errado quebra o `pnpm build`. As regras completas estão em [`.ai/rules/conteudo.md`](.ai/rules/conteudo.md).

### Como adicionar um recurso

Todo link externo fica uma vez só em `src/data/resources.ts`. Procure a URL antes de criar: o recurso pode já existir.

```ts
export const resources = {
  'o-livro-de-rust': {
    title: 'O Livro de Rust',
    url: 'https://doc.rust-lang.org/book/',
    kind: 'documentacao',
    why: 'A documentação oficial, do básico ao avançado.',
  },
} satisfies Record<string, Resource>
```

O `kind` é um dos valores de `MaterialKind` (`src/types/content.ts`).

### Como adicionar uma nova tecnologia

1.  **Registre a tecnologia** em `src/data/technologies.ts`. A chave vira a URL (`/tecnologias/rust`) e o SEO sai sozinho:

    ```ts
    rust: {
      title: 'Rust',
      description: 'Uma linguagem focada em segurança e performance.',
      color: 'bg-orange-600',
    },
    ```

2.  **Escreva as seções** em `src/features/technologies/data/technologies-rust.ts`:

    ```ts
    import type { Section } from '@/types/content'

    export const rustSections: Section[] = [
      {
        title: 'Recursos Básicos',
        level: 'beginner',
        intro: 'Comece pela documentação oficial.',
        blocks: [
          { resources: ['o-livro-de-rust'] },
          { tip: 'insight', text: 'Comece pelo Ownership e Borrowing!' },
        ],
      },
    ]
    ```

    Um recurso pode trocar o título ou o porquê só nesta página: `{ resource: 'o-livro-de-rust', why: '...' }`.

3.  **Ligue as seções** em `src/features/technologies/data/technologies-sections.ts`. O `tsc` avisa se faltar.

4.  **Ícone (opcional):** adicione um `case` em `src/components/technology-icon.tsx`.

As categorias 4Noobs seguem o mesmo caminho, com `src/data/4noobs.ts` e `src/features/4noobs/data/`.

### Páginas com texto corrido

A mentoria e o plano de estudos são componentes TSX (`src/features/mentoring/components/content/`, `src/features/study-plan/components/`). Escreva o texto em JSX: `<h2>`, `<p>`, `<ul>`, `<strong>`. Use `<Link to>` para link interno e `ResourceCard` para link de estudo.

### Componentes de conteúdo

*   **`<ContentSection title="Título" level="beginner|intermediate|advanced|tools">`**: Agrupa conteúdo com um título e badge de nível opcional.
*   **`<ResourceCard recurso="id" />`**: Card de um recurso do catálogo. Aceita `titulo` e `porque` para trocar o texto na página.
*   **`<Callout type="tip|warning|insight|info">`**: Caixas de destaque para dicas ou avisos.
*   **`<CodeBlock code="" language="" filename="">`**: Bloco de código com syntax highlighting e botão de copiar.
*   **`<QuoteBlock variant="default|primary|accent">`**: Citações estilizadas.

---
