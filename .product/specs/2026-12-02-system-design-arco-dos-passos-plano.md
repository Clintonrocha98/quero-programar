# System design — arco dos passos: plano de implementação

> Execução nativa nesta sessão, tarefa por tarefa. Os passos usam checkbox (`- [ ]`).

**Meta:** todo passo de cena tem `tipo`, o `tsc` cobra a ordem do arco, a aba Passo mostra selo, balão e resumo, e os 4 tópicos seguem o arco sem `Gancho`.

**Arquitetura:** `Passo` vira um union por `tipo`. `definirCena` infere a tupla de tipos com um parâmetro `const` e um mapped type homomórfico, e `ErroDoArco<T>` percorre a tupla como um autômato. Numa ordem errada, o argumento exige uma chave `erroDoArco` com a mensagem, e o `tsc` mostra o texto. O protótipo em `docs.local/arco-prototipo.ts` passou nos 5 casos (ordem, falta de resumo, id inválido, `blocos` fora do resumo, erro de digitação).

**Stack:** TypeScript 6, React 19, Tailwind, `lucide-react`.

**Spec:** `.product/specs/2026-12-02-system-design-arco-dos-passos.md`

## Restrições globais

- O repo não tem runner de testes. A prova é o `tsc` (casos em `docs.local/arco-casos.ts`), o `pnpm lint` e o `pnpm build`, e a página em `pnpm dev`.
- Texto em pt-BR. Comentário só para caso de borda (`.ai/rules/comentarios.md`).
- Sem token de cor novo e sem dependência nova.
- Importe pelo alias `@/`.

## Foco de revisão

1. `?passo=N` no último passo: o resumo aparece com os blocos, parado.
2. Resumo sem `blocos`: nenhuma caixa vazia.
3. Último tópico da trilha (`assincrono`) com `aSeguir`: a caixa não aparece.
4. `comparacao` em 390 px: a tabela não estoura a largura do painel (rola na horizontal dentro do bloco).
5. `objetivos[].passo` depois da migração: cada objetivo leva ao passo certo.

---

### Tarefa 1: tipo, arco, aba Passo e o tópico da requisição

**Arquivos:**
- Modificar: `src/features/system-design/types/system-design.ts`
- Modificar: `src/features/system-design/lib/system-design-cena.ts:11-20`
- Modificar: `src/features/system-design/components/aba-passo.tsx`
- Modificar: `src/features/system-design/components/linha-de-passos.tsx:7` (`readonly Passo[]`)
- Modificar: `src/features/system-design/data/system-design-como-uma-requisicao-viaja.ts`
- Modificar: `src/features/system-design/components/paginas/system-design-como-uma-requisicao-viaja.tsx` (remover `RequisicaoGancho`)
- Modificar: `src/features/system-design/data/system-design-conteudos.ts` (remover os 4 `Gancho`)
- Remover: `LatenciaGancho`, `SincronoGancho`, `AssincronoGancho` dos TSX (o texto é guardado para a Tarefa 2)
- Teste: `docs.local/arco-casos.ts` (não commitado)

**Interfaces produzidas:**
- `TipoPasso = 'contexto' | 'tecnica' | 'problema' | 'solucao' | 'resumo'`
- `Balao { tipo: 'bom-saber' | 'ideia-chave'; texto: string }`
- `BlocoResumo = BlocoChecklist | BlocoComparacao`; `BlocoComparacao` é um union por número de colunas (2, 3 e 4), com `valores` do mesmo tamanho de `colunas`
- `PassoDoTipo<T, E, C>`, `Passo<E, C> = PassoDoTipo<TipoPasso, E, C>`
- `Cena.passos: readonly [Passo<E, C>, ...Passo<E, C>[]]`
- `definirCena<E, C, const T extends readonly [TipoPasso, ...TipoPasso[]]>(cena): Cena`
- `ConteudoTopico` sem `Gancho`

- [ ] **Passo 1:** escrever `docs.local/arco-casos.ts`, que importa `definirCena` de `@/` e tem 1 cena válida e 5 inválidas: `solucao` depois de `contexto`, sem `resumo`, `blocos` num `tecnica`, `comparacao` com 2 colunas e 3 valores, e `resumo` antes de outro passo.
- [ ] **Passo 2:** rodar `npx tsc -p docs.local/tsconfig.arco.json` e conferir que falha (o tipo ainda não existe).
- [ ] **Passo 3:** implementar os tipos e `ErroDoArco` como no protótipo.
- [ ] **Passo 4:** rodar de novo. Esperado: exatamente 5 erros, um por cena inválida, com a mensagem do arco nos dois casos de ordem.
- [ ] **Passo 5:** `aba-passo.tsx`. O selo vai na linha de "PASSO N / total" e o balão fica abaixo do texto. No resumo, os blocos vêm na ordem do array e o "A SEGUIR" usa `proximoTopico(slug)`. Remover o bloco do Gancho.
- [ ] **Passo 6:** reescrever os passos da requisição no arco, absorvendo o Gancho e revendo `objetivos[].passo`.
- [ ] **Passo 7:** `pnpm lint` e conferir em `pnpm dev`: `/system-design/como-uma-requisicao-viaja?passo=N` para cada N, também em 390×844. O `pnpm build` ainda falha nos 3 tópicos sem `tipo`, e isso é esperado.
- [ ] **Passo 8:** **parar para o autor revisar.**

### Tarefa 2: os outros 3 tópicos e a rule

**Arquivos:**
- Modificar: `src/features/system-design/data/system-design-{latencia-e-throughput,sincrono,assincrono}.ts`
- Modificar: `.ai/rules/conteudo.md` (nova seção "Arco dos passos (system design)")
- Modificar: `.product/specs/2026-12-02-system-design-arco-dos-passos.md` (`status: done` só depois do build)

- [ ] **Passo 1:** migrar cada tópico. O Gancho vira texto do `contexto`, e o caso concreto vira `problema`. Rever `objetivos[].passo`.
- [ ] **Passo 2:** escrever a seção da rule: a tabela de sequências, quando usar cada balão e cada bloco do resumo, e como ler `erroDoArco`.
- [ ] **Passo 3:** `pnpm lint` e `pnpm build` verdes.
- [ ] **Passo 4:** commit `feat(system-design): arco dos passos com selo, balão e resumo`.
