import { readdirSync } from 'node:fs'
import js from '@eslint/js'
import prettier from 'eslint-config-prettier/flat'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

const relativeImport = {
  regex: '^\\.\\./',
  message: 'Importe pelo alias @/ (.ai/guidelines/general.md).',
}

const directGsap = {
  regex: '^gsap(/|$)',
  message: 'Importe gsap de @/lib/gsap (.ai/rules/animacoes.md).',
}

const otherAnimationLib = {
  regex: '^(motion|framer-motion|animejs)(/|$)',
  message: 'GSAP é a lib de animação do projeto (.ai/guidelines/presentation/02-animacoes.md).',
}

const sharedImportsAppOrFeature = {
  regex: '^@/(app|features)/',
  message: 'O compartilhado não importa de app/ nem de feature (.ai/guidelines/presentation/01-estrutura.md).',
}

const appImportsOutsidePages = {
  regex: '^@/features/[^/]+/(?!pages/)',
  message: 'app/ importa de uma feature só os arquivos de pages/ (.ai/guidelines/presentation/01-estrutura.md).',
}

const importsOtherFeature = (slug) => ({
  regex: `^@/features/(?!${slug}/)`,
  message: 'Uma feature não importa de outra feature (.ai/guidelines/presentation/01-estrutura.md).',
})

// Each block below replaces the full list of patterns. Flat config does not merge rule options.
const restrictImports = (...patterns) => ({
  'no-restricted-imports': ['error', { patterns: [relativeImport, otherAnimationLib, ...patterns] }],
})

const sharedFolders = ['components', 'hooks', 'lib', 'types', 'data'].map((folder) => `src/${folder}/**`)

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
      ...restrictImports(directGsap),
    },
  },
  {
    files: ['src/app/**'],
    rules: restrictImports(directGsap, appImportsOutsidePages),
  },
  {
    files: sharedFolders,
    rules: restrictImports(directGsap, sharedImportsAppOrFeature),
  },
  {
    files: ['src/lib/gsap.ts'],
    rules: restrictImports(sharedImportsAppOrFeature),
  },
  ...features.map((slug) => ({
    files: [`src/features/${slug}/**`],
    rules: restrictImports(directGsap, importsOtherFeature(slug)),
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
