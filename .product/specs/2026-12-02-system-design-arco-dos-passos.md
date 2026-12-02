---
title: System design — arco dos passos
status: done
date: 2026-12-02
personas: [iniciante, um-passo-a-frente]
rotas: [/system-design/:topico]
decisoes: [0001, 0002]
substitui:
  - 2026-12-02-system-design-topico-em-palco.md (linha "Passo" da tabela do painel de abas: o Gancho com selo "Problema" no passo 1)
  - 2026-12-01-system-design-anatomia-do-topico.md (bloco "O problema — Gancho (TSX)")
---

# System design — arco dos passos

## Por que

Hoje os passos de uma cena não têm papel. Todo passo é `titulo` + `texto` no mesmo tom, e o leitor não sabe se está sendo situado, aprendendo uma técnica ou vendo algo quebrar. O único "problema" é o `Gancho`, um TSX com selo "Problema" no passo 1, que abre um caso que só volta no fim.

O autor quer um **arco narrativo linear**: o começo situa e explica, o fim mostra problemas reais e as soluções deles, e o último passo resume. Cada passo mostra o seu papel num selo, e às vezes traz um balão com uma informação relacionada.

Quem escreve o conteúdo é a IA (veja a memória "autor edita conteúdo com IA"). Por isso o molde precisa ser **determinístico**: o `pnpm build` falha se um tópico sair do arco. A doc explica o molde; o tipo obriga.

Referência visual: as capturas de um site de system design que explica o acesso a uma página web (passos "TÉCNICA", "PROBLEMA" e "RESUMO", balões "BOM SABER", "IDEIA-CHAVE" e "A SEGUIR"). É inspiração de forma, não de conteúdo: o texto dos tópicos é nosso.

## Metas

- Todo passo tem um `tipo`: `contexto`, `tecnica`, `problema`, `solucao` ou `resumo`. O selo do tipo aparece no topo do passo.
- A ordem dos tipos segue o arco, e o `tsc` recusa uma cena fora dele.
- Um passo pode ter um balão de um tipo fixo.
- O último passo é um resumo. Ele tem texto e pode compor blocos opcionais (checklist, comparação) e uma frase-ponte para o próximo tópico. Cada tópico escolhe a forma do seu resumo.
- Os 4 tópicos atuais seguem o arco.

## Fora de escopo

- Mudar a cena isométrica, a timeline ou as transições.
- Mudar as abas Código, Mundo real, Trade-offs, Quiz e Aprofundar.
- Mais de um balão por passo.
- Validar o conteúdo do texto (tamanho, tom). Isso fica na rule.

## Anti-metas

- Dois formatos de passo válidos ao mesmo tempo (um com `tipo` e outro sem). A IA seguiria o errado.
- Um tópico que passa no build sem resumo ou com uma solução solta.
- Um TSX por tópico só para a narrativa. A narrativa inteira vive no dado TS.

## O arco

```
contexto+ ──▶ tecnica* ──▶ ( problema ──▶ solucao? )* ──▶ resumo
 situa          ensina        quebra        conserta        fecha
 (1 ou mais)   (0 ou mais)   (0 ou mais pares; a solução é opcional)  (exatamente 1, o último)
```

| Sequência | Válida? | Por quê |
| --- | --- | --- |
| contexto · tecnica · tecnica · problema · solucao · problema · resumo | sim | o segundo problema fecha só com o balão |
| contexto · problema · resumo | sim | técnica é opcional |
| tecnica · problema · resumo | não | falta contexto no começo |
| contexto · tecnica · solucao · resumo | não | solução sem problema logo antes |
| contexto · problema · tecnica · resumo | não | técnica depois de problema |
| contexto · tecnica | não | falta resumo |
| contexto · resumo · tecnica | não | resumo não é o último |

## Selos e balões

| `tipo` | Selo | Balão |
| --- | --- | --- |
| `contexto` | CONTEXTO | opcional |
| `tecnica` | TÉCNICA | opcional |
| `problema` | PROBLEMA | opcional |
| `solucao` | SOLUÇÃO | opcional |
| `resumo` | RESUMO | não tem; tem `blocos?` e `aSeguir?` |

O balão tem dois tipos:

| `balao.tipo` | Rótulo | Ícone (`lucide-react`) | Para quê |
| --- | --- | --- | --- |
| `bom-saber` | BOM SABER | `Lightbulb` | um fato prático ao lado do texto |
| `ideia-chave` | IDEIA-CHAVE | `Sparkles` | a lição que o passo deixa |

### Resumo: base fixa, forma livre

Todo resumo tem `titulo` e `texto`, como qualquer passo. O resto é opcional, e cada tópico usa só o que o assunto pede. As referências não são molde: a tabela só aparece num tópico que compara duas coisas.

| Peça | Opcional? | Forma | Quando usar |
| --- | --- | --- | --- |
| `titulo`, `texto` | não | igual aos outros passos | sempre |
| bloco `checklist` | sim | `pontos: [string, string, ...string[]]`, cada item com um check | o tópico é uma jornada, com lições em sequência |
| bloco `comparacao` | sim | `colunas: [string, string, ...string[]]`, `linhas: { rotulo, valores, nota? }[]`, `notas?: string[]` | o tópico contrasta duas ou mais abordagens |
| `aSeguir` | sim | frase-ponte numa caixa com `ArrowRight`, rótulo "A SEGUIR" e o título do próximo tópico de `proximoTopico(slug)` | o próximo tópico continua o assunto |

- Os blocos aparecem na ordem do array, abaixo do texto. Um resumo pode ter 0, 1 ou mais blocos.
- Na `comparacao`, cada linha tem um valor por coluna; o `tsc` recusa uma linha com a contagem errada. `nota: N` mostra um `N` sobrescrito e aponta para `notas[N - 1]`, listada abaixo da tabela.
- Sem `aSeguir`, ou no último tópico da trilha, a caixa "A SEGUIR" não aparece.
- Uma forma nova de bloco (uma linha do tempo, por exemplo) entra no catálogo quando um tópico precisar dela: muda o tipo, esta spec e a rule.

As cores do selo e do balão usam os tokens do Tailwind que o projeto já tem (`amber-accent`, `emerald-accent` e afins). Nenhum token novo.

## Antes e depois

Tipo (`types/system-design.ts`):

```ts
// Antes
export interface Passo<E, C> {
  id: string
  curto?: string
  titulo: string
  texto: string
  visiveis: (E | C)[]
  fluxos?: Fluxo<E>[]
  rotulos?: Partial<Record<E, string>>
  metricas?: Metrica[]
}

export interface ConteudoTopico extends DadosTopico {
  Gancho: ComponentType
  // ...
}

// Depois
export type TipoPasso = 'contexto' | 'tecnica' | 'problema' | 'solucao' | 'resumo'

export interface Balao {
  tipo: 'bom-saber' | 'ideia-chave'
  texto: string
}

interface PassoBase<E, C> {
  id: string
  curto?: string
  titulo: string
  texto: string
  visiveis: (E | C)[]
  fluxos?: Fluxo<E>[]
  rotulos?: Partial<Record<E, string>>
  metricas?: Metrica[]
}

export type BlocoResumo =
  | { forma: 'checklist'; pontos: [string, string, ...string[]] }
  | {
      forma: 'comparacao'
      colunas: [string, string, ...string[]]
      linhas: { rotulo: string; valores: string[]; nota?: number }[]
      notas?: string[]
    }

export type Passo<E, C> =
  | (PassoBase<E, C> & { tipo: Exclude<TipoPasso, 'resumo'>; balao?: Balao })
  | (PassoBase<E, C> & { tipo: 'resumo'; blocos?: BlocoResumo[]; aSeguir?: string })

export interface ConteudoTopico extends DadosTopico {
  // sem Gancho
  // ...
}
```

Cena (`lib/system-design-cena.ts`):

```ts
// Antes
export function definirCena<E extends string, C extends string>(cena: DefinicaoCena<E, C>): Cena

// Depois: `const` faz o tsc ler os `tipo` como literais, e o tipo do arco recusa a ordem errada
export function definirCena<E extends string, C extends string, const P extends PassosDaCena<E, C>>(
  cena: DefinicaoCena<E, C, P> & ArcoValido<P>,
): Cena
```

`ArcoValido<P>` é um tipo condicional recursivo que lê a tupla de `tipo` como um autômato com os estados do arco. Numa ordem errada, ele resolve para um objeto com uma chave de erro legível, por exemplo `{ erroDoArco: 'passo 3: solucao sem problema logo antes' }`, para que a mensagem do `tsc` diga o que quebrou.

Aba Passo (`components/aba-passo.tsx`):

```
Antes                                   Depois
┌──────────────────────────────┐        ┌──────────────────────────────┐
│ PASSO 1 / 7                  │        │ PASSO 1 / 10      [CONTEXTO] │
│ ┌ [PROBLEMA] ──────────────┐ │        │ O clique vira uma requisição │
│ │ <RequisicaoGancho/>      │ │        │ texto…                       │
│ └──────────────────────────┘ │        │ ┌ 💡 BOM SABER ─────────────┐ │
│ O clique vira uma requisição │        │ │ texto do balão           │ │
│ texto…                       │        │ └──────────────────────────┘ │
│ O QUE MUDOU                  │        │ O QUE MUDOU                  │
└──────────────────────────────┘        └──────────────────────────────┘

Dois resumos, duas formas:

┌──────────────────────────────┐        ┌──────────────────────────────┐
│ PASSO 10 / 10       [RESUMO] │        │ PASSO 11 / 11       [RESUMO] │
│ Para onde foi o tempo        │        │ Resumo: vertical vs horiz.   │
│ texto…                       │        │ texto…                       │
│ ☑ ponto 1                    │        │        VERTICAL  HORIZONTAL  │
│ ☑ ponto 2                    │        │ Como   maior     mais        │
│ ┌ → A SEGUIR ───────────────┐ │        │ Falha  total     parcial²    │
│ │ Latência e throughput:   │ │        │ ² nota…                      │
│ │ frase-ponte              │ │        │ (sem aSeguir)                │
│ └──────────────────────────┘ │        └──────────────────────────────┘
└──────────────────────────────┘
 texto + checklist + aSeguir             texto + comparacao
```

O selo sai do canto superior direito, na mesma linha de "PASSO N / total".

## Comportamento esperado

- Dado que abro um tópico, então o passo 1 mostra o selo CONTEXTO e não há bloco de Gancho.
- Dado que avanço os passos, então cada um mostra o selo do seu `tipo`.
- Dado um passo com `balao`, então vejo a caixa com o ícone e o rótulo do tipo do balão abaixo do texto. Sem `balao`, nada aparece.
- Dado que chego ao último passo, então vejo o selo RESUMO, o texto e os blocos do resumo na ordem do array.
- Dado um resumo sem `blocos`, então vejo só o texto, sem caixa vazia.
- Dado um resumo com `comparacao` e `nota: 2` numa linha, então vejo o `²` no valor e a nota 2 abaixo da tabela.
- Dado um resumo com `aSeguir` e um próximo tópico, então vejo a caixa "A SEGUIR" com o título dele. Sem `aSeguir` ou no último tópico da trilha, a caixa não aparece.
- Dado que uma linha de `comparacao` tem mais valores que colunas, então o `tsc` recusa.
- Dado que abro `?passo=N`, então o passo N aparece com o seu selo e balão, parado.
- Dado que um tópico tem um `solucao` sem `problema` logo antes, então o `pnpm build` falha no `tsc` com a mensagem do arco.
- Dado que um tópico não termina em `resumo`, então o `pnpm build` falha.
- Dado que um passo que não é resumo tem `blocos`, então o `tsc` recusa.
- Dado que clico num objetivo, então a cena vai ao passo dele (os índices em `objetivos` são revistos na migração).

## Migração dos 4 tópicos

1. `como-uma-requisicao-viaja` primeiro, como referência. O autor revisa antes de seguir.
2. `latencia-e-throughput`, `sincrono` e `assincrono`, no mesmo molde.

Em cada tópico:

- A motivação do `Gancho` vai para o texto do passo `contexto`, e o caso concreto vira um passo `problema`.
- Apagar o componente `*Gancho` em `components/paginas/system-design-<slug>.tsx` e a referência em `data/system-design-conteudos.ts`.
- Revisar os índices de `objetivos[].passo` e as respostas do questionário que citam um passo.
- Os passos de problema e solução mostram a mudança na cena (métrica, rótulo, fluxo), não só no texto.

## Abordagens

| | Abordagem | Ganha | Paga |
| --- | --- | --- | --- |
| **A (escolhida)** | Union discriminado por `tipo` e ordem cobrada por tipo condicional recursivo em `definirCena` | O `pnpm build` falha no `tsc`; segue o padrão do repo (os ids dos passos já são cobrados assim) | Tipo recursivo mais difícil de ler; a mensagem de erro precisa de cuidado |
| B | `validarArco()` em runtime, lançando erro em `definirCena` | Mensagem de erro livre | O `vite build` não executa o módulo: o build passa e o erro só aparece quando a página abre |
| C | Só a rule e um template de dado | Simples | Nada obriga; a IA pode sair do molde sem aviso |

O autor escolheu A.

## Decisões do autor

1. Cinco tipos de passo, com `contexto` como selo próprio.
2. A solução é opcional e só vem logo depois de um problema.
3. O `Gancho` sai, e o conteúdo dele é absorvido pelo arco.
4. Dois tipos de balão (`bom-saber` e `ideia-chave`), 0 ou 1 por passo fora do resumo.
5. O resumo tem base fixa (`titulo` e `texto`) e forma livre: blocos opcionais de um catálogo fechado (`checklist` e `comparacao`) e um `aSeguir` opcional, com o link vindo de `proximoTopico`. As capturas de referência não são molde.
6. O build cobra o tipo e a ordem.
7. Os 4 tópicos migram nesta rodada, a requisição primeiro.

## Decisões do builder

- O texto do erro do arco e o nome dos estados do autômato.
- A cor exata de cada selo e balão, dentro dos tokens que existem.
- Onde o balão fica em relação a "o que mudou" (proposta: balão logo abaixo do texto, "o que mudou" depois).
- Como o `tsc` cobra que cada linha da `comparacao` tenha um valor por coluna. A ideia é aproveitar o `const` de `definirCena`. Se o tipo ficar ilegível, a regra passa para a rule de conteúdo e o cenário BDD correspondente sai desta spec. Avise o autor antes.
- O layout da `comparacao` em 390 px de largura (a referência cabe com 3 colunas estreitas).

## Onde está

- `src/features/system-design/types/system-design.ts`: `Passo`, `TipoPasso`, `Balao`, `ConteudoTopico`.
- `src/features/system-design/lib/system-design-cena.ts`: `definirCena`, `ArcoValido`.
- `src/features/system-design/components/aba-passo.tsx`: selo, balão e resumo.
- `src/features/system-design/data/system-design-*.ts` e `components/paginas/system-design-*.tsx`: os 4 tópicos.
- `.ai/rules/conteudo.md`: seção "Arco dos passos (system design)", uma receita curta para a IA com a tabela de sequências válidas e o que fazer quando o `tsc` acusar o arco.

## Revisão 1: a cena conta o arco

Na revisão da requisição, o autor apontou que o problema e a solução existiam só no texto. A cena não mudava, e as pílulas do diagrama eram poucas e todas da mesma cor.

8. **Rótulo com tom.** `rotulos` aceita a string de antes ou `{ texto, tom: 'alerta' | 'ok' }`. `alerta` pinta a pílula de `rose-accent` e põe um contorno vermelho no nó; `ok` pinta a pílula de `emerald-accent`. A string sozinha continua com o destaque amarelo.
9. **Posição por passo.** O passo ganha `posicoes?: Partial<Record<E, [number, number]>>`, que sobrescreve o `g` da entidade só naquele passo. O GSAP anima o nó, as linhas, os pacotes e o enquadramento (`viewBox`) entre um passo e outro. Exemplo: no passo "longe", o servidor e o banco deslizam para longe do navegador; no "perto", voltam.
10. **Pílulas nos nós e nas linhas, acumulando.** `rotulos` aceita id de entidade ou de conexão. A pílula de conexão fica no meio da linha e acompanha a linha quando um nó se move. O tempo de rede vai na linha, o tempo de trabalho no nó. Como o passo guarda o estado completo, uma pílula que ainda vale se repete nos passos seguintes, e o diagrama do fim vira um mapa do tempo. A rule de conteúdo cobra isso.

- Dado o passo "longe", então o servidor e o banco aparecem mais longe do navegador, a câmera abre e a pílula "EUA: volta 120 ms" fica vermelha.
- Dado que volto do passo "perto" para o "longe", então os nós deslizam de volta, sem salto.
- Dado `prefers-reduced-motion`, então os nós aparecem direto na posição do passo.
- Dado o passo "resposta", então cada nó e cada linha por onde a requisição passou mostram o seu tempo.
