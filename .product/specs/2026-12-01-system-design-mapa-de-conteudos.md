---
title: System design — mapa de conteúdos
status: draft
date: 2026-12-01
issue: 4
personas: [iniciante, um-passo-a-frente]
rotas: [/system-design, /system-design/:topico]
decisoes: [0001, 0002]
---

# System design — mapa de conteúdos

## Problema

A spec do funcionamento ([2026-12-01-system-design-funcionamento](./2026-12-01-system-design-funcionamento.md)) define rotas, visões e registro, mas deixa em aberto **o que a seção ensina**: os módulos, os tópicos, os níveis, os problemas e a regra dos recursos.

O núcleo da seção são os tópicos de um teste técnico de nível pleno que o autor estudou, no contexto de filas e processamento assíncrono. Os temas correlatos vêm depois. Por isso o mapa precisa deixar fácil acrescentar um tópico ou um módulo.

## Contexto

- O registro único fica em `src/data/system-design.ts` e guarda tópicos publicados, tópicos planejados, módulos e níveis (spec do funcionamento, decisão 8).
- Os metadados do tópico são `titulo`, `descricao`, `modulo`, `nivel` e `antes` (decisão 9).
- O "Próximo" segue a ordem do registro dentro do módulo e passa ao primeiro tópico do módulo seguinte (decisão 10). A ordem dos módulos e dos tópicos é, então, o caminho de leitura padrão.
- A `STRATEGY.md` (`Princípios de curadoria`) já exige que todo recurso seja gratuito de forma permanente e tenha nível, tipo e uma frase de porquê.

## Decisões

1. **Nove módulos, nesta ordem:** Fundamentos → Escala → Armazenamento → Confiabilidade → Comunicação → Arquitetura → Segurança → Entrega → Sistemas completos. Confiabilidade vem antes de Comunicação porque retry e timeout motivam fila, idempotência e DLQ. Sistemas completos fica por último porque cada sistema junta tópicos de vários módulos. Arquitetura e Entrega ainda não têm tópico planejado.
2. **A v1 publica só Fundamentos, com quatro tópicos:** Como uma requisição viaja, Latência e throughput, Síncrono e Assíncrono. O recorte evita repetição:
   - *Como uma requisição viaja*: o caminho de uma chamada (DNS, TCP, servidor, resposta).
   - *Latência e throughput*: como medir o tempo de uma chamada e quantas o sistema aguenta.
   - *Síncrono*: o cliente espera, e uma cadeia de chamadas soma latências. É a dor que motiva a fila.
   - *Assíncrono*: o conceito de não esperar o resultado, as formas (callback, evento, fila) e o custo de cada uma.
3. **Os 12 tópicos do teste técnico são tópicos próprios.** Nove ficam em Comunicação e três em Confiabilidade. O texto público não cita a empresa nem o enunciado.
   - *Concorrência entre workers* é o padrão *competing consumers*, por isso fica na fila e não em Dados.
   - *Backfill junto com tempo real* e *Isolamento entre tenants* (o *noisy neighbor*) são problemas de fila.
   - *Aceitar agora, processar depois* é o padrão concreto (`202 Accepted`, id e endpoint de status). *Assíncrono*, em Fundamentos, é o conceito.
4. **Ingestão de webhooks** é o primeiro sistema inteiro. Ele junta idempotência, ordem, mensagem veneno, backfill e isolamento num caso só.
5. **O registro guarda os tópicos publicados e os planejados, em listas separadas.** Um planejado é só título e módulo, em `topicosPlanejadosSystemDesign`, e aparece na sidebar sem link. Publicar um tópico é tirá-lo dessa lista, criar a entrada em `topicosSystemDesign` e os arquivos dele em `src/features/system-design/`. Acrescentar um módulo é um id a mais na lista de módulos.
6. **O nível é o nível de carreira em cuja entrevista o tópico costuma aparecer:**

   | `nivel` | Quem | Critério |
   | --- | --- | --- |
   | `iniciante` | júnior, quem estuda sozinho | o piso de conhecimento basta |
   | `intermediario` | pleno | projetar um fluxo que funciona e sobrevive a falha |
   | `avancado` | sênior | garantia entre máquinas: consenso, CAP, *exactly-once* |

   Na v1 só `iniciante` tem tópico. Os outros níveis aparecem na apresentação sem link (spec do funcionamento, decisão 4).
7. **Problemas como sintoma (suspensa).** A sidebar agrupa só por módulo, e o registro não guarda problemas. A lista de problemas e a coluna `problemas` abaixo ficam como referência, caso uma tela volte a precisar delas.
8. **O título usa o termo que o mercado brasileiro fala.** Na primeira aparição no texto, o termo vem nas duas línguas com uma frase de definição: "vazão (*throughput*)", "mensagem veneno (*poison message*)". Na dúvida, o inglês ganha no título, porque é o termo que a pessoa vai ouvir na entrevista.
9. **Recursos: de 1 a 3 por tópico**, além dos critérios da `STRATEGY.md`. A qualidade decide; entre recursos de qualidade parecida, o pt-BR ganha. O designed-to-scale entra só quando cobre o tópico. O formato do campo fica com a #5.
10. **O conteúdo é próprio.** O system-design-primer fica de fora: nenhum trecho é adaptado e ele não entra como recurso. Do designed-to-scale vem só a ideia de formato, sem copiar roteiro, cena ou texto.

```
01 Fundamentos ─▶ 02 Escala ─▶ 03 Armazenamento ─▶ 04 Confiabilidade ─▶ 05 Comunicação ─▶ 06 Arquitetura ─▶ 07 Segurança ─▶ 08 Entrega ─▶ 09 Sistemas completos
   v1               (correlatos)   (correlatos)        3 do teste           9 do teste        (vazio)           (correlatos)     (vazio)      webhooks
 iniciante                                            intermediario        intermediario                                                     intermediario
```

## Mapa

A ordem das tabelas é a ordem do registro.

### Módulos e níveis

```ts
export const modulosSystemDesign = {
  fundamentos: 'Fundamentos',
  escala: 'Escala',
  armazenamento: 'Armazenamento',
  confiabilidade: 'Confiabilidade',
  comunicacao: 'Comunicação',
  arquitetura: 'Arquitetura',
  seguranca: 'Segurança',
  entrega: 'Entrega',
  'sistemas-completos': 'Sistemas completos',
} as const

export const niveisSystemDesign = {
  iniciante: 'Iniciante',
  intermediario: 'Intermediário',
  avancado: 'Avançado',
} as const
```

### Problemas (referência, fora do registro)

| id | Rótulo |
| --- | --- |
| `site-lento` | O site ficou lento |
| `resposta-demora` | Uma operação demora demais para responder |
| `pico-de-trafego` | O tráfego aumentou de repente |
| `processou-duas-vezes` | Algo foi processado duas vezes |
| `mensagem-trava-fila` | Uma mensagem trava a fila |
| `fora-de-ordem` | Os eventos chegaram fora de ordem |
| `dependencia-falha` | Um serviço de que dependo falha |
| `cliente-atrasa-outros` | Um cliente atrasa os outros |
| `sem-visibilidade` | Não sei o que acontece em produção |
| `producao-caiu` | Produção caiu |

### Tópicos

**Fundamentos** (v1, `iniciante`)

| slug | Título | problemas | antes |
| --- | --- | --- | --- |
| `como-uma-requisicao-viaja` | Como uma requisição viaja | `site-lento` | — |
| `latencia-e-throughput` | Latência e throughput | `site-lento`, `pico-de-trafego` | `como-uma-requisicao-viaja` |
| `sincrono` | Síncrono | `site-lento`, `resposta-demora` | `latencia-e-throughput` |
| `assincrono` | Assíncrono | `resposta-demora` | `sincrono` |

**Confiabilidade** (`intermediario`)

| slug | Título | problemas | antes |
| --- | --- | --- | --- |
| `timeouts-e-retries-com-backoff` | Timeouts e retries com backoff | `dependencia-falha`, `mensagem-trava-fila` | `sincrono` |
| `observabilidade` | Observabilidade | `sem-visibilidade` | `latencia-e-throughput` |
| `resposta-a-incidente` | Resposta a incidente | `producao-caiu` | `observabilidade` |

**Comunicação** (`intermediario`)

| slug | Título | problemas | antes |
| --- | --- | --- | --- |
| `aceitar-agora-processar-depois` | Aceitar agora, processar depois | `resposta-demora` | `assincrono` |
| `filas` | Filas | `resposta-demora`, `pico-de-trafego` | `aceitar-agora-processar-depois` |
| `concorrencia-entre-workers` | Concorrência entre workers | `pico-de-trafego`, `processou-duas-vezes` | `filas` |
| `idempotencia` | Idempotência | `processou-duas-vezes` | `filas`, `timeouts-e-retries-com-backoff` |
| `falha-no-meio-do-processamento` | Falha no meio do processamento | `processou-duas-vezes`, `dependencia-falha` | `idempotencia` |
| `mensagem-veneno-e-dlq` | Mensagem veneno e DLQ | `mensagem-trava-fila` | `filas`, `timeouts-e-retries-com-backoff` |
| `ordem-de-eventos` | Ordem de eventos | `fora-de-ordem` | `filas` |
| `backfill-junto-com-tempo-real` | Backfill junto com tempo real | `cliente-atrasa-outros` | `filas` |
| `isolamento-entre-tenants` | Isolamento entre tenants | `cliente-atrasa-outros` | `filas` |

**Sistemas completos** (`intermediario`)

| slug | Título | problemas | antes |
| --- | --- | --- | --- |
| `ingestao-de-webhooks` | Ingestão de webhooks | `processou-duas-vezes`, `fora-de-ordem`, `cliente-atrasa-outros` | `idempotencia`, `ordem-de-eventos`, `mensagem-veneno-e-dlq`, `backfill-junto-com-tempo-real`, `isolamento-entre-tenants` |

### Correlatos futuros

Eles não têm data. Já estão em `topicosPlanejadosSystemDesign`. Entram como publicados quando o autor decidir, com nível pelo critério da decisão 6.

- **Fundamentos:** Contas de guardanapo (*back-of-the-envelope*).
- **Escala:** Vertical vs. horizontal, Load balancer, Serviços stateless, Cache, CDN.
- **Armazenamento:** SQL vs. NoSQL, Índices, Replicação, Sharding, Transações.
- **Confiabilidade:** Redundância e failover, Rate limiting.
- **Comunicação:** Pub/Sub.
- **Segurança:** Autenticação, Autorização.
- **Sistemas completos:** Encurtador de URL.

## Texto da apresentação

Rascunho para o autor revisar.

> **Para quem é:** quem se prepara para entrevista técnica e quem estuda sozinho e quer entender como sistemas reais aguentam carga e falha.
>
> **Iniciante:** você já fez uma API e quer entender o que acontece entre o clique e a resposta. É o que a entrevista de júnior pergunta.
>
> **Intermediário:** você já trabalha com backend e precisa desenhar um fluxo que não perde nem duplica dados quando algo falha. É o que a entrevista de pleno cobra.
>
> **Avançado:** você projeta sistemas que rodam em várias máquinas e decide que garantia cada parte oferece. É o que a entrevista de sênior cobra.

## Comportamento esperado

**Módulos e "Próximo"**
- Dado que leio "Assíncrono", o último tópico de Fundamentos, e "Escala" não tem tópico publicado, então "Próximo" aponta para o primeiro tópico publicado do módulo seguinte que tem tópico.
- Dado que leio o último tópico de Confiabilidade, então "Próximo" aponta para "Aceitar agora, processar depois".

**Planejados**
- Dado que a v1 só publica Fundamentos, então a sidebar mostra os 9 módulos, e Escala, Armazenamento, Confiabilidade, Comunicação, Segurança e Sistemas completos listam os planejados sem link.
- Dado que publico "Cache", então tiro "Cache" de `topicosPlanejadosSystemDesign` e crio a entrada em `topicosSystemDesign`, e o contador de Escala passa de "em breve" a `0/1`.

**Nível e apresentação**
- Dado que a v1 só tem tópicos `iniciante`, então a apresentação mostra o link de Iniciante, e Intermediário e Avançado aparecem com o perfil e sem link.

**Termos**
- Dado que um tópico usa "throughput" no título, então a primeira aparição no texto traz "vazão (*throughput*)" com uma frase de definição.

**Recursos**
- Dado que um tópico é publicado, então ele tem de 1 a 3 recursos gratuitos, cada um com nível, tipo e frase de porquê.
- Dado que um recurso em pt-BR e um em inglês têm qualidade parecida, então entra o pt-BR.

**Compatibilidade**
- Dado que acrescento um tópico novo de um módulo que já existe, então mudo só o registro e os arquivos do tópico. A lista de módulos e níveis não muda.
- Dado que um tópico ou um planejado usa um id de módulo ou nível que não existe, então o `tsc` falha no `pnpm build`.

## O que não faz

- Escrever o texto dos tópicos. Isso vem depois desta spec e da #5.
- Publicar tópicos de módulos além de Fundamentos na v1.
- Adaptar ou indicar o system-design-primer.

## Pesquisa necessária

- Ler as lições de Foundations do designed-to-scale **só como referência de formato e profundidade**.
- Levantar de 1 a 3 recursos gratuitos para cada um dos 4 tópicos da v1, com o pt-BR desempatando.

## Depende de

- #5: os campos de recursos, cena, questionário e código do tópico.
- #6: o motor de cena.

## Onde está

`src/data/system-design.ts` (módulos, níveis, os 4 tópicos da v1 e os planejados). O texto dos tópicos fica em `src/features/system-design/` (veja a spec da anatomia do tópico). O texto da apresentação está em `pages/system-design-apresentacao.tsx`, como o rascunho acima.
