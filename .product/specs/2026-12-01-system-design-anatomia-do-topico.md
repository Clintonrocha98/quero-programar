---
title: System design — anatomia do tópico
status: draft
date: 2026-12-01
issue: 5
personas: [iniciante, um-passo-a-frente]
rotas: [/system-design/:topico]
decisoes: [0001, 0002]
---

# System design — anatomia do tópico

## Problema

As specs do funcionamento e do mapa de conteúdos definem rotas, visões e o que a seção ensina. Falta definir **como um tópico é apresentado**: os blocos da página, a ordem e o formato de cada um.

## Decisões

As recomendações da issue foram aceitas sem debate, para ver o produto e ajustar a partir dele.

1. > Substituída por 2026-12-02-system-design-topico-em-palco.md.

   **Ordem dos blocos.** Primeiro o problema, depois a explicação visual, depois o concreto, a reflexão e a checagem. A página do tópico fixa a ordem; o tópico só preenche os blocos.

   ```
   ┌ Cabeçalho ───── caminho · título · descrição · módulo · nível · minutos · "Ajuda ter lido"
   ├ O problema ──── Gancho (TSX): um caso concreto
   ├ Objetivos ───── cada objetivo aponta para um passo da cena
   ├ Passo a passo ─ cena (dado TS, motor da spec do motor de cena)
   ├ Em código ───── Codigo (TSX) com abas [ Pseudocódigo | TypeScript | PHP | Python ]
   ├ Mundo real ──── MundoReal (TSX): cenário com contexto, números e consequência
   ├ Trade-offs ──── TradeOffs (TSX): o que você ganha e o que paga
   ├ Questionário ── 3 perguntas, explicação em toda alternativa
   ├ Aprofundar ──── 1 a 3 recursos (ResourceCard)
   └ Próximo ─────── calculado pela ordem do registro
   ```

2. **Linguagens.** Pseudocódigo, TypeScript, PHP e Python. O pseudocódigo é obrigatório, mais pelo menos uma linguagem real. Uma aba sem exemplo não aparece. O tipo `ExemploCodigo` faz o `tsc` cobrar as duas regras.
3. **A aba escolhida vale para a página inteira** e começa em Pseudocódigo. A escolha não é salva.
4. **Mundo real.** Um caso real anonimizado quando existir; senão, um cenário fictício plausível, marcado como "cenário ilustrativo". Nunca o enunciado de um teste técnico.
5. **Questionário.** Múltipla escolha com feedback imediato. Depois da resposta, a pergunta trava e toda alternativa mostra a sua explicação. O placar aparece no fim, com um botão "Refazer". Nada é salvo.
6. **Arquivos por tópico** (slug no nome, como pede a estrutura por feature):
   - `data/system-design-<slug>.ts`: minutos, objetivos, cena, questionário, recursos e o exemplo de código.
   - `components/paginas/system-design-<slug>.tsx`: `Gancho`, `Codigo`, `MundoReal` e `TradeOffs`.
   - `data/system-design-conteudos.ts`: junta os dois num `Record<SlugTopicoSystemDesign, ConteudoTopico>`. Um tópico no registro sem conteúdo quebra o `tsc`.
7. **Tom.** Parte do piso da decisão 0002. Todo termo acima do piso é definido em uma frase na primeira aparição, com as duas línguas quando o mercado usa o inglês.
8. **Recursos.** De 1 a 3, tipados como tupla. Um quarto recurso quebra o `tsc`.

## Comportamento esperado

- Dado que abro um tópico, então vejo os blocos na ordem acima.
- Dado que clico num objetivo, então a cena vai ao passo dele e a página rola até a cena.
- Dado que escolho PHP num bloco de código, então todos os blocos da página mostram PHP. Um bloco sem PHP mostra o pseudocódigo.
- Dado que respondo uma pergunta, então ela trava, a alternativa certa fica verde, a minha errada fica vermelha e todas mostram a explicação.
- Dado que respondo todas, então vejo "N de M certas" e posso refazer.
- Dado que troco de tópico, então a linguagem volta ao pseudocódigo e o questionário recomeça.

## O que não faz

- Salvar a linguagem escolhida ou o resultado do questionário.
- Escolha dentro da cena e simulação contínua.

## Onde está

`src/features/system-design/pages/system-design-topico.tsx` (ordem dos blocos), `types/system-design.ts` (`ConteudoTopico`, `ExemploCodigo`, `Pergunta`), `components/codigo-em-abas.tsx`, `components/questionario.tsx`, `components/objetivos.tsx`, `contexts/linguagem-codigo-*`.
