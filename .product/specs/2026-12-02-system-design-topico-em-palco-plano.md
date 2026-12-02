# Tópico em palco com cena isométrica — plano de implementação

> **Para agentes:** use superpowers:subagent-driven-development ou superpowers:executing-plans para executar tarefa por tarefa. Os passos usam checkbox (`- [ ]`).

**Objetivo:** trocar a página do tópico de system design (rolagem de 10 blocos) por uma tela fixa: cena isométrica como palco, passos embaixo e painel de abas à direita (embaixo no celular).

**Arquitetura:** o motor de cena atual evolui (abordagem A). A `Entidade` passa a ter posição na grade isométrica (`g`), e uma função pura projeta essa posição em pixels. O SVG desenha cada nó por um catálogo de formas indexado por `TipoEntidade`. A timeline GSAP com um label por passo continua; os pacotes andam pelo traço das conexões. A página lê o passo da URL (`usePassoCena`) em cada componente, sem contexto novo.

**Stack:** React 19, Vite, TypeScript, Tailwind, GSAP (`@gsap/react`), lucide-react.

**Spec:** `.product/specs/2026-12-02-system-design-topico-em-palco.md`. Leia junto com este plano. Referência visual: o protótipo em `src/features/system-design/prototipo-visual/variante-isometrico.tsx`, que se abre em dev em `/prototipo/system-design-visual?variant=isometrico`.

## Restrições globais

- Todo texto em pt-BR. Identificadores de domínio em português, como no código atual.
- Nenhuma dependência nova. A animação é GSAP + SVG; ícones vêm de `lucide-react`.
- Importe pelo alias `@/`. Import relativo só entre arquivos da mesma pasta.
- Arquivos em kebab-case, com o slug da feature no nome quando forem `lib/` ou `data/`.
- Animação: só `transform` e `opacity`, ease-out na entrada e na saída, nada surge de `scale(0)`. `useGSAP` com `scope`; `contextSafe` em animação criada depois da montagem; respeite `prefers-reduced-motion` (`.ai/guidelines/presentation/02-animacoes.md`).
- Não adicione `eslint-disable`, `@ts-ignore`, `@ts-expect-error` ou `any`.
- Commits em Conventional Commits pt-BR, com escopo `system-design` (ou `layout` e `navegacao` quando couber), **sem** trailer de coautoria de IA.
- O repo não tem runner de testes. A verificação usa scripts em `docs.local/` (pasta ignorada pelo git):
  - Node 24 roda `.mts` direto, porque remove os tipos; a lib de cena só tem `import type`, então pode ser importada pelo caminho do arquivo.
  - Playwright roda via `uv run` com `executable_path="/home/clintonrocha/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome"`.
  - O dev server roda em `BASE=http://localhost:5288` (já existe um aberto). Se não existir, use `pnpm dev --port 5288`.
- Antes de dizer que uma tarefa está pronta: `pnpm exec tsc --noEmit` e `pnpm exec eslint --max-warnings 0 <arquivos tocados>`. Na última tarefa, `pnpm lint` e `pnpm build` completos.

## Foco da revisão

Cinco riscos que nenhum teste de tarefa pega sozinho, e onde cada um é coberto:

1. **Conteúdo longo numa aba.** Em 1440×900, a aba Código ou Quiz de um tópico pode empurrar a página e gerar scroll Y. O esperado é que só o painel role. Coberto em `verificar-palco.py` → `sem_scroll_y`, para todas as abas (Tarefa 5).
2. **Trocar de passo rápido.** Avançar 3 vezes seguidas antes da animação acabar não pode deixar nó fantasma nem pacote de passo antigo. Coberto em `verificar-palco.py` → `cliques_rapidos` (Tarefa 4).
3. **Trocar de tópico com a cena pausada ou no meio de uma animação.** A cena nova começa no passo 1, despausada e sem pacote do tópico anterior. Coberto em `verificar-palco.py` → `troca_de_topico` (Tarefa 3).
4. **Celular 390×844 com rótulo longo** (`'código + banco: 40 ms'`). A pílula não pode sair do `viewBox` nem cobrir outra pílula de forma ilegível. Coberto por screenshot de todos os passos em 390×844, com revisão visual (Tarefa 2).
5. **Drawer de módulos no desktop.** Ele abre, fecha pelo X, pelo overlay e ao navegar, e não fica aberto ao trocar de tópico. Coberto em `verificar-palco.py` → `drawer_desktop` (Tarefa 4).

---

## Mapa de arquivos

| Arquivo | Responsabilidade | Tarefa |
| --- | --- | --- |
| `src/features/system-design/types/system-design.ts` | `Entidade.g`, `Fluxo.resposta` | 1 |
| `src/features/system-design/lib/system-design-cena.ts` | projeção, trechos com tipo, `viewBox`, setas, partes da métrica | 1 |
| `src/features/system-design/data/system-design-*.ts` (4 cenas) | coordenadas `g`, `resposta: true` | 1 |
| `src/features/system-design/components/formas-isometricas.tsx` | `Prisma`, `Cilindro`, `Pilula`, `FormaEntidade` | 2 |
| `src/features/system-design/components/cena.tsx` | só o palco SVG, mais o botão Pausar e as métricas sobrepostas | 2, 3 |
| `src/features/system-design/hooks/use-cena-motion.ts` | timeline, pacotes, pausa | 3 |
| `src/features/system-design/components/metricas-cena.tsx` | pílulas de métrica com contagem | 3 |
| `src/app/components/sidebar/sidebar-drawer.tsx` | prop `emTodaLargura` | 4 |
| `src/app/App.tsx` | `LayoutSystemDesign` sem `AppLayout` | 4 |
| `src/features/system-design/components/linha-de-passos.tsx` | bolinhas (desktop) e `← N/total →` (celular) | 4 |
| `src/features/system-design/pages/system-design-topico.tsx` | grade em palco, cabeçalho, botão Módulos | 4, 5 |
| `src/features/system-design/components/painel-topico.tsx` | abas e rodapé Voltar/Próximo | 5 |
| `src/features/system-design/components/aba-passo.tsx` | Gancho no passo 1, texto, mudanças, métricas (celular), objetivos | 5 |
| `src/features/system-design/components/objetivos.tsx` | lista "Você vai aprender" com check | 5 |
| `src/features/system-design/components/secao-topico.tsx` | apagar (fica sem uso) | 5 |
| `src/features/system-design/prototipo-visual/` + rota em `App.tsx` | apagar | 6 |
| `.product/specs/2026-12-01-system-design-*.md` (anatomia, motor) | marcar as decisões substituídas | 6 |

---

### Tarefa 1: Schema na grade isométrica e trechos com tipo

**Arquivos:**
- Modificar: `src/features/system-design/types/system-design.ts:6-21`
- Modificar: `src/features/system-design/lib/system-design-cena.ts`
- Modificar: as 4 cenas em `src/features/system-design/data/`
- Modificar: `src/features/system-design/components/cena.tsx` (só para compilar: posição por `projetar`, `viewBox` por `viewBoxDaCena`)
- Teste: `docs.local/verificar-cena.mts`

**Interfaces:**
- Produz, em `types/system-design.ts`:
  - `Entidade { rotulo: string; tipo: TipoEntidade; g: [number, number] }` (sai `x` e `y`)
  - `Fluxo<E> { rota: [E, E, ...E[]]; idaEVolta?: boolean; resposta?: true }`
  - `type TipoTrecho = 'requisicao' | 'resposta'`
- Produz, em `lib/system-design-cena.ts`:
  - `const UNIDADE = 56`
  - `projetar(g: [number, number], altura = 0): { x: number; y: number }`, com `x = (gx − gy)·0,866·UNIDADE` e `y = (gx + gy)·0,5·UNIDADE − altura·UNIDADE`
  - `interface Trecho<E extends string = string> { de: E; para: E; tipo: TipoTrecho }`
  - `trechosDoFluxo<E extends string>(fluxo: Fluxo<E>): Trecho<E>[]`
  - `viewBoxDaCena(cena: Cena): string`: bounding box das entidades projetadas, com margem de 120 nas laterais, 180 em cima e 100 embaixo, no formato `"minX minY largura altura"`
  - `setasDoPasso` e `conexoesAtivas`, com a mesma assinatura de hoje, mas calculadas a partir de `trechosDoFluxo` e `projetar`
  - `partesDaMetrica(valor: string): { numero: number; sufixo: string } | null`, que só aceita inteiro no início: `/^(\d+)(.*)$/`
  - `mudancasDoPasso`, sem mudança

- [ ] **Passo 1: escrever a verificação que falha.** Crie `docs.local/verificar-cena.mts`, que importa `../src/features/system-design/lib/system-design-cena.ts` e usa `node:assert/strict`:

```ts
const tipos = (rota: string[], extra = {}) =>
  trechosDoFluxo({ rota, ...extra } as never).map((t) => `${t.de}>${t.para}:${t.tipo}`)

assert.deepEqual(tipos(['cliente', 'api', 'pagamento', 'api', 'cliente']), [
  'cliente>api:requisicao', 'api>pagamento:requisicao', 'pagamento>api:resposta', 'api>cliente:resposta',
])
assert.deepEqual(tipos(['cliente', 'pedidos', 'pagamento', 'pedidos', 'estoque', 'pedidos', 'email']).map((t) => t.split(':')[1]), [
  'requisicao', 'requisicao', 'resposta', 'requisicao', 'resposta', 'requisicao',
])
assert.deepEqual(tipos(['navegador', 'dns'], { idaEVolta: true }), ['navegador>dns:requisicao', 'dns>navegador:resposta'])
assert.deepEqual(tipos(['servidor', 'balanceador', 'navegador'], { resposta: true }).map((t) => t.split(':')[1]), ['resposta', 'resposta'])
assert.deepEqual(tipos(['a', 'b', 'c']).map((t) => t.split(':')[1]), ['requisicao', 'requisicao'])

assert.deepEqual(projetar([0, 0]), { x: 0, y: 0 })
assert.deepEqual(projetar([1, 0]), { x: 0.866 * 56, y: 28 })
assert.equal(projetar([0, 0], 1).y, -56)

assert.deepEqual(partesDaMetrica('132 ms'), { numero: 132, sufixo: ' ms' })
assert.equal(partesDaMetrica('≈ 5,1 s'), null)
```

O script não importa as cenas: elas importam `definirCena` pelo alias `@/` como valor, e o Node não resolve o alias. As cenas são conferidas pelo `tsc` e pelo playwright.

- [ ] **Passo 2: rodar e ver falhar.** `node docs.local/verificar-cena.mts`. Esperado: erro de export ausente (`trechosDoFluxo`).

- [ ] **Passo 3: implementar os tipos e a lib** com as assinaturas acima. Regra de `trechosDoFluxo`, na ordem:
  1. Se `resposta`, todo trecho é resposta.
  2. Senão, um trecho `de→para` é resposta se `para→de` já apareceu antes na mesma rota.
  3. Com `idaEVolta`, a lista ganha a volta inteira (rota invertida) como resposta.

- [ ] **Passo 4: rodar e ver passar.** `node docs.local/verificar-cena.mts`. Esperado: sai sem erro.

- [ ] **Passo 5: migrar as 4 cenas.**
  - Troque `x`/`y` por `g`. Os rótulos não mudam.
  - Escolha `g` de modo que conexões vizinhas fiquem no mesmo `gx` ou no mesmo `gy`, e que entidades vizinhas fiquem a pelo menos 3 unidades uma da outra.
  - Para `como-uma-requisicao-viaja`, use as do protótipo: `navegador [0, 4.5]`, `dns [0, 0.8]`, `balanceador [3.5, 4.5]`, `servidor [3.5, 1]`, `banco [3.5, -2.5]`.
  - Adicione `resposta: true` em `system-design-como-uma-requisicao-viaja.ts:180` e `system-design-assincrono.ts:149`.

- [ ] **Passo 6: fazer a `cena.tsx` atual compilar.** Posicione os `rect` por `projetar(entidade.g)` e use `viewBox={viewBoxDaCena(cena)}`. Em `use-cena-motion.ts`, os pacotes leem `projetar(entidade.g)` no lugar de `entidade.x`/`y`. É uma ponte: a Tarefa 2 reescreve o desenho.

- [ ] **Passo 7: verificar.** `pnpm exec tsc --noEmit` (sem erro) e `pnpm exec eslint --max-warnings 0 src/features/system-design` (sem aviso). Abra `/system-design/como-uma-requisicao-viaja?passo=5`: os nós aparecem nas posições isométricas, ainda como retângulos.

- [ ] **Passo 8: commit.**

```bash
git add src/features/system-design
git commit -m "refactor(system-design): posicionar entidades na grade isométrica e tipar trechos"
```

---

### Tarefa 2: Formas isométricas e o palco SVG

**Arquivos:**
- Criar: `src/features/system-design/components/formas-isometricas.tsx`
- Modificar: `src/features/system-design/components/cena.tsx` (passa a ser só o palco)
- Teste: `docs.local/verificar-palco.py` (criado aqui, cresce nas próximas tarefas)

**Interfaces:**
- Consome: `projetar`, `UNIDADE`, `viewBoxDaCena`, `trechosDoFluxo`, `conexoesAtivas`, `setasDoPasso` (Tarefa 1).
- Produz:
  - `FormaEntidade({ tipo }: { tipo: TipoEntidade }): JSX.Element`, desenhada com a base da entidade em `(0, 0)`.
  - `const encaixesPorTipo: Record<TipoEntidade, { base: number; topo: number }>`: o `y` da pílula do rótulo (embaixo) e o da pílula do passo (em cima).
  - `Pilula({ x, y, texto, destaque }: { x: number; y: number; texto: string; destaque?: boolean })`
  - `Cena({ cena, aoTerminar }: { cena: Cena; aoTerminar: () => void })`, que mantém a assinatura de hoje.
  - Atributos que a Tarefa 3 usa:
    - `data-scene-item={id}` no `<g>` de cada entidade e conexão;
    - `data-scene-pilula={id}` em cada pílula;
    - `data-scene-traco={idConexao}` no `<path>` de cada conexão;
    - `data-scene-no={id}` no `<g>` interno que "pula".

- [ ] **Passo 1: escrever a verificação que falha.** `docs.local/verificar-palco.py` (PEP 723, `playwright==1.47.0`) com a função `formas_por_tipo(page)`. Ela abre cada tópico em `?passo=<último>` em 1440×900 e confere duas coisas:
  - cada entidade visível tem `[data-scene-item=<id>] polygon, [data-scene-item=<id>] path, [data-scene-item=<id>] ellipse` (pelo menos uma forma, não um `rect` solto);
  - não há `pageerror`.

  Salve screenshots de **todos os passos** dos 4 tópicos em 1440×900 e em 390×844 em `docs.local/palco/<topico>-<passo>-<largura>.png`.

- [ ] **Passo 2: rodar e ver falhar.** `uv run docs.local/verificar-palco.py formas`. Esperado: falha (hoje são `rect`).

- [ ] **Passo 3: implementar `formas-isometricas.tsx`.**
  - Porte `Prisma`, `Cilindro`, `Laptop` e `Pilula` do protótipo (`variante-isometrico.tsx`), usando `projetar` e `UNIDADE` da lib.
  - Contorno `#0b0e12` com 2,2 de espessura e `strokeLinejoin="round"`.
  - Base losangular de ±1,25 unidade, com `#34d39914` de preenchimento e `#34d39955` de borda.
  - O catálogo por tipo, com dimensões em unidades da grade e cores em topo / esquerda / frente / direita:

| Tipo | Forma | Dimensões | Cores |
| --- | --- | --- | --- |
| `cliente` | laptop (protótipo) | base 1,1 × 0,95 × 0,22 | `#e9e0d0` `#cfc4b2` `#c2b6a3` `#aa9d89` |
| `dns` | hexágono r 0,9, h 0,72, `Globe` no topo | — | `#fde4a8` `#f6c768` `#efb64c` `#d0952f` |
| `balanceador` | caixa 0,85 × 0,85 × 0,45, `Shuffle` no topo | — | `#b8f1f8` `#72d6e8` `#5cc6da` `#3fa6bb` |
| `servidor` | caixa 0,8 × 0,8 × 1,05, 2 gavetas na face esquerda | — | `#cfe0f7` `#9dbde8` `#8aaedf` `#6f93c6` |
| `servico` | caixa 0,75 × 0,75 × 0,8, `Box` no topo | — | `#d5dbe5` `#a9b4c4` `#98a3b4` `#7d8899` |
| `banco` | cilindro rx 44 px, altura 62 px, 2 faixas | — | topo `#d6f7e7`, corpo `#86dfb6` |
| `fila` | caixa 1,2 × 0,55 × 0,5, 4 divisórias na face esquerda | — | `#f3c98b` `#d9a45c` `#cc9850` `#b07e3a` |
| `worker` | caixa 0,75 × 0,75 × 0,8, `Cog` no topo | — | `#ddd3fb` `#b9a6f2` `#ab96ec` `#8f78d6` |

  O ícone no topo usa a matriz da face de cima do protótipo: `matrix(0.866·U/40, 0.5·U/40, −0.866·U/40, 0.5·U/40, x, y)`.

- [ ] **Passo 4: reescrever `cena.tsx` como palco.**
  - Um SVG com `viewBox={viewBoxDaCena(cena)}` e `className="h-full w-full"`.
  - Ordem de desenho:
    1. grade isométrica (`<pattern>` do protótipo, traço `#252d39`);
    2. conexões;
    3. entidades, ordenadas por `gx + gy` crescente, para as de trás ficarem atrás;
    4. setas;
    5. pacotes.
  - A conexão ativa tem traço `#e8e3d8` de 3 px. A inativa tem `#3a4556` de 2 px, tracejada `6 6`.
  - A `section` continua com `tabIndex={0}`, `onKeyDown` (← → e, na Tarefa 3, Espaço) e o `aria-label` atual.
  - O texto do passo, as mudanças, as métricas e os botões **saem** deste componente: as Tarefas 4 e 5 os recolocam.
  - Até a Tarefa 4, a página mostra a cena sem texto, e isso é esperado.

- [ ] **Passo 5: rodar e ver passar.** `uv run docs.local/verificar-palco.py formas`. Esperado: passa, sem `pageerror`. Abra os PNGs de 390×844 e confira o risco 4 do Foco da revisão: nenhuma pílula fora do quadro. Se uma pílula sair, ajuste o `g` da cena ou a margem de `viewBoxDaCena`.

- [ ] **Passo 6: `tsc` e `eslint` nos arquivos tocados.** Commit:

```bash
git commit -am "feat(system-design): desenhar a cena com formas isométricas"
```

Antes, `git add src/features/system-design/components/formas-isometricas.tsx`.

---

### Tarefa 3: Movimento — timeline, pacotes, pausa e métricas

**Arquivos:**
- Modificar: `src/features/system-design/hooks/use-cena-motion.ts`
- Criar: `src/features/system-design/components/metricas-cena.tsx`
- Modificar: `src/features/system-design/components/cena.tsx` (botão Pausar, Espaço, métricas sobrepostas, legenda)
- Teste: `docs.local/verificar-palco.py` (funções `pacotes`, `pausa`, `reduzido`, `troca_de_topico`)

**Interfaces:**
- Consome: os atributos `data-scene-*` da Tarefa 2; `trechosDoFluxo`, `partesDaMetrica`.
- Produz:
  - `useCenaMotion(cena, indice, { scope }) => { marcarSalto: () => void; pausado: boolean; alternarPausa: () => void }`
  - `MetricasCena({ metricas, compacto }: { metricas: Metrica[]; compacto?: boolean })`, em que `compacto` mostra só a métrica de rótulo `Total`.
  - Atributos no pacote: `data-scene-packet` e `data-tipo="requisicao|resposta"`.

- [ ] **Passo 1: escrever as verificações que falham**, em `verificar-palco.py`:
  - `pacotes`: em `/system-design/como-uma-requisicao-viaja?passo=6`, depois de 1,5 s, existe `[data-scene-packet][data-tipo=resposta]` com opacidade > 0 e nenhum `[data-tipo=requisicao]` visível. Em `?passo=2`, aparecem os dois tipos ao longo de 4 s (amostre a cada 100 ms).
  - `pausa`: clique em "Pausar" e leia o `transform` do pacote visível; 600 ms depois ele é o mesmo. O botão passa a "Retomar". Depois de Espaço com a cena em foco, o `transform` volta a mudar.
  - `reduzido`: com `reduced_motion="reduce"`, em `?passo=2`, nenhum pacote fica com opacidade > 0 em 2 s, e existem setas (`polygon` de seta) nas conexões ativas.
  - `troca_de_topico`: pause em `como-uma-requisicao-viaja?passo=4` e navegue pelo link para `sincrono`. Esperado: sem `?passo`, botão "Pausar" (não "Retomar") e nenhum pacote com rota de entidade que não exista em `sincrono`.

- [ ] **Passo 2: rodar e ver falhar.** `uv run docs.local/verificar-palco.py pacotes pausa reduzido troca_de_topico`.

- [ ] **Passo 3: reescrever `use-cena-motion.ts`.** Mantenha a estrutura atual de `montarTimeline`, com o espaçador e os labels, e troque a coreografia de cada passo pela tabela da spec:
  - **Nó entrando:** `[data-scene-item]` de 0 para 1 de opacidade e de `y: −16` para 0, em 0,4 s com `power2.out`.
  - **Pílulas:** `[data-scene-pilula]` de 0 para 1 de opacidade e de `y: −6` para 0, em 0,25 s, começando em `'<0.15'`.
  - **Conexão entrando:** `[data-scene-traco]` com `strokeDasharray`/`strokeDashoffset` de comprimento até 0, em 0,4 s com `power2.out`. O comprimento vem de `getTotalLength()` na montagem.
  - **Saída:** opacidade 0 e `y: 8` em 0,25 s com `power2.out`.
  - **Pacotes:**
    - cada trecho de `trechosDoFluxo` é um `<path>` invisível entre `projetar` dos dois nós;
    - o pacote anda por ele com `getPointAtLength`, num tween de progresso com `ease: 'none'` e duração `comprimento / 240` (mínimo 0,4 s);
    - ao chegar, o `[data-scene-no]` de destino faz `y: −4` e volta (`yoyo`, 0,12 s cada lado) e um eco em círculo vai de `r` 4 a 24 e de opacidade 0,9 a 0 em 0,5 s;
    - os trechos de um fluxo rodam em sequência, os fluxos do passo em paralelo, e cada fluxo repete com `repeatDelay` 0,7;
    - todos os fluxos ficam numa `gsap.timeline` pai; `alternarPausa` chama `.pause()` ou `.resume()` nela e guarda `pausado` em `useState`;
    - a timeline pai é recriada quando `indice` ou `cena` muda; `pausado` volta a `false` quando `cena` muda.
  - **Cor do pacote:** `fill` `#fbbf24` para requisição e `#34d399` para resposta.
  - **Reduced motion:** use `gsap.matchMedia` como hoje; os pacotes não são criados.
  - **Salto:** além de `marcarSalto`, a mudança de passo usa `seek` quando o índice novo difere do anterior em mais de 1 (clique numa bolinha distante ou num objetivo). Guarde o índice anterior num `useRef`.

- [ ] **Passo 4: `metricas-cena.tsx`.**
  - Uma pílula por métrica, com borda âmbar na métrica `Total`.
  - Quando o valor muda e `partesDaMetrica` devolve número nos dois valores, um tween de 0,4 s com `power2.out` conta do número antigo ao novo e escreve `${Math.round(n)}${sufixo}`. Caso contrário, o valor troca direto.
  - Com reduced motion, troca direto.
  - Ela lê o passo por `usePassoCena`.

- [ ] **Passo 5: integrar na `cena.tsx`.**
  - `MetricasCena` fica no canto superior esquerdo (absoluto). No celular (abaixo de `lg`) recebe `compacto`.
  - O botão Pausar/Retomar (`Pause`/`Play` do lucide) fica no canto superior direito. No celular só o ícone aparece, com `aria-label`.
  - A legenda "● requisição ● resposta" fica no canto inferior esquerdo, com `hidden lg:flex`.
  - Espaço com a cena em foco chama `alternarPausa` e `preventDefault`.

- [ ] **Passo 6: rodar e ver passar.** Mesmo comando do Passo 2. Esperado: as 5 passam.

- [ ] **Passo 7: `tsc` e `eslint`.** Commit:

```bash
git commit -m "feat(system-design): animar passos, pacotes por tipo e pausa da cena"
```

---

### Tarefa 4: Layout em palco, drawer de módulos e linha de passos

**Arquivos:**
- Modificar: `src/app/components/sidebar/sidebar-drawer.tsx:9-11,71,80`
- Modificar: `src/app/App.tsx:44-50`
- Criar: `src/features/system-design/components/linha-de-passos.tsx`
- Modificar: `src/features/system-design/pages/system-design-topico.tsx`
- Teste: `verificar-palco.py` (funções `sem_scroll_y`, `drawer_desktop`, `cliques_rapidos`)

**Interfaces:**
- Consome: `Cena` (Tarefas 2 e 3), `usePassoCena`, `useSidebar`, `topicosEmOrdem`, `gruposTopicos`.
- Produz:
  - `SidebarDrawer({ children, emTodaLargura }: { children?: ReactNode; emTodaLargura?: boolean })`: com `emTodaLargura`, o overlay e o painel perdem `lg:hidden`.
  - `LinhaDePassos({ passos }: { passos: Passo[] })`. Em `lg`, mostra as bolinhas numeradas com o rótulo `id.split('-').join(' ')`; abaixo de `lg`, mostra `← N / total →`. A bolinha chama `irPara`; o salto sem animação para passo distante já vem do `useCenaMotion` (Tarefa 3).
  - Um "Tópico N de M" calculado pela posição do slug em `gruposTopicos[modulo].publicados`.

- [ ] **Passo 1: escrever as verificações que falham.**
  - `sem_scroll_y`: para os 4 tópicos, em 1440×900 e em 390×844, `document.scrollingElement.scrollHeight <= innerHeight + 1`.
  - `cliques_rapidos`: em 1440×900, `como-uma-requisicao-viaja` sem `?passo`, clique nas bolinhas 2, 3 e 4 com 80 ms entre os cliques. Depois de 1,5 s, todo `[data-scene-item]` fora de `passos[3].visiveis` tem opacidade 0 e todo item dentro tem opacidade 1 (risco 2 do Foco da revisão).
  - `drawer_desktop`: em 1440×900 não existe `aside` fixo à esquerda. O botão "Módulos" abre o drawer (`[role=dialog][aria-label="Menu de navegação"]` com `transform` sem `-100%`). O X fecha. Reabrir e clicar num link de tópico fecha o drawer e navega.

- [ ] **Passo 2: rodar e ver falhar.**

- [ ] **Passo 3: `SidebarDrawer` com `emTodaLargura`.** Use `cn('…', !emTodaLargura && 'lg:hidden')` nas linhas 71 e 80.

- [ ] **Passo 4: `LayoutSystemDesign`** passa a renderizar `<SidebarDrawer emTodaLargura><SystemDesignSidebar /></SidebarDrawer><Outlet />`, sem `AppLayout`, sem rodapé e sem `py-10`.

- [ ] **Passo 5: `linha-de-passos.tsx`**, com os estilos do protótipo (`prototipo-visual.tsx`, o `<nav>` "Neste tópico").

- [ ] **Passo 6: página em palco.** Raiz `h-[calc(100dvh-4rem)] lg:h-dvh overflow-hidden`, com o header global de `h-16` só abaixo de `lg`.

  Desktop:
  - grade `grid-rows-[auto_minmax(0,1fr)]`;
  - cabeçalho: botão "Módulos" (`PanelLeft` + texto) que chama `toggleSidebar`, o breadcrumb `NN. Módulo / Tópico N de M`, o título, a descrição, "Ajuda ter lido" e as tags à direita;
  - corpo `grid-cols-[minmax(0,1fr)_400px]`: à esquerda, `Cena` (`flex-1 min-h-0`) e `LinhaDePassos`; à direita, um placeholder `<aside>` vazio até a Tarefa 5.

  Celular, de cima para baixo: "Tópico N de M" (`text-xs`), o título (`truncate`), a cena com `h-[40%]`, `LinhaDePassos` e o painel (placeholder).

  O `window.scrollTo(0, 0)` do efeito atual sai: a página não rola. O `aoTerminar` continua chamando `marcarTopicoLido(slug)`.

- [ ] **Passo 7: rodar e ver passar.** `sem_scroll_y`, `drawer_desktop` e `cliques_rapidos`. Rode de novo `formas` e `pacotes`, para conferir que nada quebrou.

- [ ] **Passo 8: `tsc` e `eslint`.** Commit:

```bash
git commit -m "feat(system-design): página do tópico em palco fixo com drawer de módulos"
```

---

### Tarefa 5: Painel de abas e aba Passo

**Arquivos:**
- Criar: `src/features/system-design/components/painel-topico.tsx`
- Criar: `src/features/system-design/components/aba-passo.tsx`
- Modificar: `src/features/system-design/components/objetivos.tsx`
- Modificar: `src/features/system-design/pages/system-design-topico.tsx` (troca o placeholder)
- Apagar: `src/features/system-design/components/secao-topico.tsx`
- Teste: `verificar-palco.py` (funções `abas`, `gancho`, `objetivo_leva_ao_passo`, `ultimo_passo`, `metricas_celular`, e `sem_scroll_y` estendida a todas as abas)

**Interfaces:**
- Consome: `ConteudoTopico` (`Gancho`, `Codigo`, `MundoReal`, `TradeOffs`, `questionario`, `recursos`, `objetivos`, `cena`), `usePassoCena`, `mudancasDoPasso`, `MetricasCena`, `proximoTopico`, `marcarTopicoLido`.
- Produz:
  - `PainelTopico({ slug, conteudo }: { slug: SlugTopicoSystemDesign; conteudo: ConteudoTopico })`
  - `AbaPasso({ slug, conteudo }: { slug: SlugTopicoSystemDesign; conteudo: ConteudoTopico })`
  - `Objetivos({ objetivos, totalPassos }: ObjetivosProps)`, com a mesma assinatura e outra apresentação.

- [ ] **Passo 1: escrever as verificações que falham.**
  - `abas`: existem as abas `Passo`, `Código`, `Mundo real`, `Trade-offs`, `Quiz` e `Aprofundar`, nessa ordem (`role=tab`), e `Passo` está selecionada. Clicar em `Código` mostra o bloco de código.
  - `gancho`: em `?passo=1`, a aba Passo contém o texto "Problema" (selo) antes do título do passo. Em `?passo=2`, não contém.
  - `objetivo_leva_ao_passo`: clicar no objetivo de `passo: 4` muda a URL para `?passo=4` e mantém a aba Passo.
  - `ultimo_passo`: no último passo, o botão do rodapé diz `Próximo tópico: <título do próximo>` e leva a ele, e `localStorage` marca o tópico como lido (mesma chave que `system-design-progresso.ts` usa). No último passo do último tópico, o botão fica desabilitado.
  - `metricas_celular`: em 390×844, `como-uma-requisicao-viaja?passo=6`. Sobre a cena aparece só uma métrica (`Total`), e a aba Passo lista as 7.
  - `sem_scroll_y`: repetir para cada aba aberta, nos 4 tópicos e nas duas larguras (risco 1 do Foco da revisão).

- [ ] **Passo 2: rodar e ver falhar.**

- [ ] **Passo 3: `painel-topico.tsx`.**
  - `role="tablist"` com as 6 abas, aba ativa em `useState`, que começa em `'passo'` e volta a `'passo'` quando `slug` muda (passe `key={slug}` na página).
  - O conteúdo rola por dentro: `min-h-0 flex-1 overflow-y-auto`.
  - Código, Mundo real e Trade-offs usam os componentes TSX do tópico dentro do `prose` atual (`SecaoTopico prosa` usava as classes `prose`; copie as classes antes de apagar o arquivo).
  - Quiz usa `Questionario key={slug}`.
  - Aprofundar mostra os `ResourceCard` em uma coluna, mais o link "Próximo tópico" no fim, como o bloco atual da página.
  - Rodapé, só em `lg`: Voltar e `Próximo: <título do próximo passo>`. No último passo, `Próximo tópico: <título>`, com `Link` para `/system-design/<proximo>`. Sem próximo, desabilitado. Abaixo de `lg`, quem faz Voltar/Próximo é a `LinhaDePassos`.
  - Envolva o painel e a página no `LinguagemCodigoProvider key={slug}` atual.

- [ ] **Passo 4: `aba-passo.tsx`**, de cima para baixo:
  1. Só no celular (`lg:hidden`): as tags, a descrição e "Ajuda ter lido".
  2. `PASSO N / total`.
  3. No passo 1: o selo "Problema" e o `<Gancho />`.
  4. O título e o texto do passo.
  5. "O que mudou" (`mudancasDoPasso`).
  6. Só no celular: a lista completa de métricas.
  7. "Você vai aprender" (`<Objetivos>`).

- [ ] **Passo 5: `objetivos.tsx`.** Uma lista com check (✓ verde quando `indice + 1 >= objetivo.passo`), no estilo do protótipo. Clicar chama `irPara(objetivo.passo − 1)`; sai o `scrollIntoView`.

- [ ] **Passo 6: trocar o placeholder** da página por `<PainelTopico>`. Apague `secao-topico.tsx`.

- [ ] **Passo 7: rodar e ver passar.** Todas as funções do script: `formas pacotes pausa reduzido cliques_rapidos troca_de_topico sem_scroll_y drawer_desktop abas gancho objetivo_leva_ao_passo ultimo_passo metricas_celular`.

- [ ] **Passo 8: `tsc` e `eslint`.** Commit:

```bash
git commit -m "feat(system-design): painel de abas com passo, código, mundo real, trade-offs, quiz e recursos"
```

---

### Tarefa 6: Limpeza, specs e checks completos

**Arquivos:**
- Apagar: `src/features/system-design/prototipo-visual/` (pasta inteira)
- Modificar: `src/app/App.tsx` (remover o `lazy` de `PrototipoVisual`, o comentário e a rota `/prototipo/system-design-visual`)
- Modificar: `.product/specs/2026-12-01-system-design-anatomia-do-topico.md` (decisão 1 e diagrama) e `.product/specs/2026-12-01-system-design-motor-de-cena.md` (decisões 2, 6 e 7): no começo de cada decisão substituída, adicione `> Substituída por 2026-12-02-system-design-topico-em-palco.md.`
- Modificar: `.product/specs/2026-12-02-system-design-topico-em-palco.md`, seção "Onde vai ficar", com os arquivos reais.

- [ ] **Passo 1: apagar o protótipo e a rota.** `rg -n 'prototipo' src` não deve retornar nada.
- [ ] **Passo 2: marcar as decisões substituídas** nas duas specs antigas e atualizar "Onde vai ficar".
- [ ] **Passo 3: checks completos.** `pnpm lint` (ESLint `--max-warnings 0` + `prettier --check`; `pnpm format` corrige) e depois `pnpm build` (`tsc`, `vite build`, `build:seo`). Esperado: os dois sem erro. Se `build:seo` quebrar por causa do tipo `Entidade`, confira `scripts/lib/rotas-seo.mjs`: ele lê `src/data/system-design.ts`, não as cenas, então isso não deveria acontecer.
- [ ] **Passo 4: rodar a verificação inteira** uma última vez: `uv run docs.local/verificar-palco.py` (todas as funções). Abra 3 PNGs de 390×844 e 3 de 1440×900 e confira o enquadramento.
- [ ] **Passo 5: commit.**

```bash
git add -A src .product
git commit -m "chore(system-design): remover protótipo visual e marcar decisões substituídas nas specs"
```
