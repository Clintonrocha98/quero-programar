import { readdirSync } from 'node:fs'
import js from '@eslint/js'
import prettier from 'eslint-config-prettier/flat'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

const importRelativo = {
  regex: '^\\.\\./',
  message: 'Importe pelo alias @/ (.ai/guidelines/general.md).',
}

const gsapDireto = {
  regex: '^gsap(/|$)',
  message: 'Importe gsap de @/lib/gsap (.ai/rules/animacoes.md).',
}

const outraLibDeAnimacao = {
  regex: '^(motion|framer-motion|animejs)(/|$)',
  message: 'GSAP é a lib de animação do projeto (.ai/guidelines/presentation/02-animacoes.md).',
}

const compartilhadoImportaAppOuFeature = {
  regex: '^@/(app|features)/',
  message: 'O compartilhado não importa de app/ nem de feature (.ai/guidelines/presentation/01-estrutura.md).',
}

const appImportaForaDePages = {
  regex: '^@/features/[^/]+/(?!pages/)',
  message: 'app/ importa de uma feature só os arquivos de pages/ (.ai/guidelines/presentation/01-estrutura.md).',
}

const importaOutraFeature = (slug) => ({
  regex: `^@/features/(?!${slug}/)`,
  message: 'Uma feature não importa de outra feature (.ai/guidelines/presentation/01-estrutura.md).',
})

// Cada bloco abaixo troca a lista inteira de patterns: o flat config não junta opções de regra.
const restringirImports = (...patterns) => ({
  'no-restricted-imports': ['error', { patterns: [importRelativo, outraLibDeAnimacao, ...patterns] }],
})

const pastasCompartilhadas = ['components', 'hooks', 'lib', 'types', 'data'].map((pasta) => `src/${pasta}/**`)

const features = readdirSync('src/features')

export default defineConfig([
  globalIgnores(['dist', 'docs.local', '**/*.{js,mjs,cjs}']),
  {
    linterOptions: { noInlineConfig: true },
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      reactHooks.configs.flat.recommended,
    ],
    languageOptions: {
      parserOptions: { projectService: true },
    },
    plugins: { 'react-refresh': reactRefresh },
    rules: {
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/no-confusing-void-expression': ['error', { ignoreArrowShorthand: true }],
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      '@typescript-eslint/prefer-nullish-coalescing': ['error', { ignorePrimitives: { string: true } }],
      ...restringirImports(gsapDireto),
    },
  },
  {
    files: ['src/app/**'],
    rules: restringirImports(gsapDireto, appImportaForaDePages),
  },
  {
    files: pastasCompartilhadas,
    rules: restringirImports(gsapDireto, compartilhadoImportaAppOuFeature),
  },
  {
    files: ['src/lib/gsap.ts'],
    rules: restringirImports(compartilhadoImportaAppOuFeature),
  },
  ...features.map((slug) => ({
    files: [`src/features/${slug}/**`],
    rules: restringirImports(gsapDireto, importaOutraFeature(slug)),
  })),
  {
    files: ['src/data/4noobs.ts', 'src/data/technologies.ts', 'src/data/system-design.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: "ImportDeclaration[importKind='value']",
          message: 'O registro só tem dado e import type; o build:seo o lê no Node (.ai/rules/conteudo.md).',
        },
      ],
    },
  },
  prettier,
])
