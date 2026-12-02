import { CodigoEmAbas } from '@/features/system-design/components/codigo-em-abas'
import { exemploPercentil } from '@/features/system-design/data/system-design-latencia-e-throughput'

export function LatenciaGancho() {
  return (
    <>
      <p>
        Numa Black Friday, a API de uma loja aguenta bem até as 20h. Às 20h05, o tráfego sobe 50%, e cada chamada passa
        de 100 ms para 5 s. Nenhum servidor caiu e não há erro nos logs. O sistema só não dá conta de tantas chamadas ao
        mesmo tempo.
      </p>
      <p>
        Para prever esse ponto (e explicar o que aconteceu), você precisa de duas medidas diferentes:{' '}
        <strong>latência</strong> e <strong>vazão</strong>.
      </p>
    </>
  )
}

export function LatenciaCodigo() {
  return (
    <>
      <p>
        Percentil é a medida que separa as chamadas em ordem: o <strong>p50</strong> (a mediana) é o tempo que metade
        das chamadas não ultrapassa; o <strong>p99</strong>, o tempo que 99% não ultrapassam. Calcular é ordenar os
        tempos e pegar a posição certa.
      </p>
      <CodigoEmAbas exemplo={exemploPercentil} />
      <p>
        Em produção, a ferramenta de monitoramento faz essa conta por você. O que importa é saber ler: a média junta a
        maioria rápida com a minoria lenta e esconde a minoria.
      </p>
    </>
  )
}

export function LatenciaMundoReal() {
  return (
    <>
      <p>
        Cenário ilustrativo. Uma API de pagamentos tem p50 de 80 ms e p99 de 2 s. &ldquo;Só 1% das chamadas é
        lenta&rdquo;, diz o time.
      </p>
      <p>
        Mas a página de checkout chama essa API 10 vezes. A chance de pelo menos uma das 10 cair no 1% lento é 1 −
        0,99¹⁰, cerca de 10%. Uma em cada dez compras fica lenta, embora &ldquo;só 1%&rdquo; das chamadas seja.
      </p>
      <p>
        Por isso, times definem metas de latência pelo p99 ou p95, e não pela média. E por isso a cauda importa mais
        quanto mais chamadas uma tela faz.
      </p>
    </>
  )
}

export function LatenciaTradeOffs() {
  return (
    <ul>
      <li>
        <strong>Mais threads ou mais servidores</strong> aumentam a vazão, mas todos disputam o mesmo banco. O gargalo
        muda de lugar, e o próximo limite passa a ser o banco.
      </li>
      <li>
        <strong>Uma fila de espera</strong> absorve um pico curto. Num pico longo, ela só adia o problema e aumenta a
        latência de todo mundo. Às vezes é melhor recusar logo (HTTP 429, &ldquo;muitas requisições&rdquo;) do que fazer
        todos esperarem.
      </li>
      <li>
        <strong>Processar em lote</strong> (juntar vários itens numa operação) aumenta a vazão, porque divide o custo
        fixo. Em troca, cada item espera o lote encher, e a latência dele sobe.
      </li>
    </ul>
  )
}
