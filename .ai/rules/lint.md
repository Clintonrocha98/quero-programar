---
paths:
  - 'eslint.config.js'
  - 'tsconfig.json'
  - '.prettierrc.json'
  - '.prettierignore'
---

# Lint e formatação

O ESLint roda com `strictTypeChecked` e `stylisticTypeChecked`, e o `tsconfig.json` liga `strict` e `noUncheckedIndexedAccess`. O Prettier formata; o ESLint não opina sobre formato (`eslint-config-prettier`).

## Corrija a causa antes de criar exceção

- Um comentário `eslint-disable` não tem efeito: a config liga `linterOptions.noInlineConfig`. Não escreva um.
- Uma exceção é um bloco no `eslint.config.js` com `files` apontando para os arquivos exatos e a regra desligada só ali. A exceção diz por que existe, numa linha acima do bloco.
- Não afrouxe para passar: não troque `error` por `warn` ou `off`, não remova uma flag do `tsconfig.json` e não adicione uma opção a uma regra sem medir quantas violações ela some e por quê.

## Regras de arquitetura

- As fronteiras de `.ai/guidelines/presentation/01-estrutura.md` e o import de `gsap` são patterns de `no-restricted-imports`, montados por `restringirImports`. O flat config não junta as opções de uma regra entre blocos: cada bloco passa a lista inteira.
- Uma regra nova de import escrita em `.ai/` vira um pattern aqui na mesma mudança, com `regex` ancorado. O `group` segue a sintaxe do gitignore: `gsap` casaria também `@/lib/gsap`.

## Armadilhas ao corrigir um erro

- `no-unnecessary-condition` diz que uma guarda é desnecessária quando o tipo diz que o valor sempre existe. Antes de apagar a guarda, procure um `as` que esconde `undefined` ou `null` (ex.: `JSON.parse(x) as T`). Se o tipo mente, corrija o tipo, não a guarda.
- `||` com string é permitido (`ignorePrimitives.string`): `valor || placeholder` faz a string vazia cair no placeholder. Não troque por `??`.
- Um array estático que nunca fica vazio é tipado como tupla não vazia (`[T, ...T[]]`), para `arr[0]` ser `T` sem asserção.
