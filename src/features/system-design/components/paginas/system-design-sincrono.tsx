import { CodigoEmAbas } from '@/features/system-design/components/codigo-em-abas'
import { exemploSincrono } from '@/features/system-design/data/system-design-sincrono'

export function SincronoGancho() {
  return (
    <>
      <p>
        No checkout de uma loja, o botão &ldquo;Finalizar compra&rdquo; chama a API de pedidos. A API cobra o cartão,
        reserva o estoque e manda o e-mail de confirmação, um depois do outro, e só então responde.
      </p>
      <p>
        Num dia ruim, o serviço de e-mail demora 4 s. Quem está comprando fica 4 s olhando um spinner por causa de um
        e-mail que nem precisava esperar.
      </p>
    </>
  )
}

export function SincronoCodigo() {
  return (
    <>
      <p>
        No código, a ordem das chamadas define o tempo. Chamadas que não dependem uma da outra podem rodar em paralelo,
        e o tempo passa a ser o da mais lenta, não a soma.
      </p>
      <CodigoEmAbas exemplo={exemploSincrono} />
      <p>
        Cuidado com o nome: <code>await</code> e <code>async</code> deixam o código <strong>não bloqueante</strong> (a
        thread atende outras requisições enquanto espera). Para quem chamou a API, porém, a chamada continua síncrona: a
        resposta só sai quando o e-mail termina.
      </p>
    </>
  )
}

export function SincronoMundoReal() {
  return (
    <>
      <p>
        Cenário ilustrativo. Um marketplace monta a página do produto chamando 8 serviços em sequência: preço, frete,
        estoque, avaliações, recomendações e outros. Cada um responde em 50 ms no p50, mas o p99 de cada um é 800 ms.
      </p>
      <p>
        Com 8 chamadas, a chance de pelo menos uma cair no p99 é 1 − 0,99⁸, cerca de 8%. Quase uma em cada 13 visitas
        espera cerca de 750 ms a mais.
      </p>
      <p>
        A correção do time teve duas partes. Primeiro, chamar em paralelo o que é independente. Depois, dar um tempo
        limite (<strong>timeout</strong>) ao que é opcional: se as recomendações não chegam em 200 ms, a página sai sem
        elas.
      </p>
    </>
  )
}

export function SincronoTradeOffs() {
  return (
    <>
      <p>Síncrono não é ruim. Ele é o padrão por bons motivos:</p>
      <ul>
        <li>
          <strong>A favor:</strong> é simples de ler, de depurar e de testar. O erro volta para quem pode tratar. Quando
          a resposta chega, o trabalho está feito (consistência imediata).
        </li>
        <li>
          <strong>Contra:</strong> as latências somam e as disponibilidades multiplicam. Quem chama segura uma conexão
          e, muitas vezes, uma thread enquanto espera.
        </li>
        <li>
          <strong>Use quando</strong> a resposta depende do resultado (o pagamento passou?) e o trabalho é rápido. Tire
          do caminho o que pode esperar: é o assunto do próximo tópico.
        </li>
      </ul>
    </>
  )
}
