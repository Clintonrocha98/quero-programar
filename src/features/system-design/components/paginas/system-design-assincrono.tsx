import { CodigoEmAbas } from '@/features/system-design/components/codigo-em-abas'
import { exemploAssincrono } from '@/features/system-design/data/system-design-assincrono'

export function AssincronoGancho() {
  return (
    <>
      <p>
        O checkout do tópico anterior espera o e-mail sair antes de responder. Quando o serviço de e-mail fica lento, a
        compra fica lenta. Quando ele cai, a compra falha.
      </p>
      <p>
        Mas quem compra não precisa do e-mail para saber que comprou. E se a API respondesse logo e mandasse o e-mail
        depois? Numa comunicação <strong>assíncrona</strong>, quem pede não espera o trabalho terminar: recebe um
        &ldquo;recebido&rdquo; e segue. O trabalho acontece depois, em outro lugar.
      </p>
    </>
  )
}

export function AssincronoCodigo() {
  return (
    <>
      <p>
        O padrão tem duas metades: quem <strong>publica</strong> a mensagem (a API) e quem <strong>consome</strong> (o
        worker). Elas rodam em processos diferentes e só se conhecem pela fila.
      </p>
      <CodigoEmAbas exemplo={exemploAssincrono} />
      <p>
        O exemplo em Python usa uma fila em memória para mostrar a ideia. Ela some se o processo cair. Em produção, a
        fila vive fora da aplicação, num <strong>broker</strong> (o serviço que guarda e entrega as mensagens), como
        RabbitMQ, Amazon SQS ou Redis.
      </p>
    </>
  )
}

export function AssincronoMundoReal() {
  return (
    <>
      <p>
        Cenário ilustrativo. Na Black Friday, os pedidos de uma loja chegam a 10 vezes o normal durante 30 minutos. O
        provedor de e-mail aceita no máximo 100 envios por segundo.
      </p>
      <p>
        Com o envio síncrono, o checkout ficaria preso ao limite do provedor: acima de 100 compras por segundo, as
        compras começariam a falhar. Com a fila, o checkout aceita todos os pedidos. A fila cresce durante o pico, e o
        worker envia no ritmo que o provedor aceita. Os últimos e-mails saem alguns minutos depois, e nenhuma compra se
        perde.
      </p>
      <p>
        Esse uso da fila, como amortecedor de pico, tem nome: <strong>nivelamento de carga</strong> (
        <em>load leveling</em>).
      </p>
    </>
  )
}

export function AssincronoTradeOffs() {
  return (
    <>
      <p>Há três formas comuns de não esperar. Cada uma tem um custo:</p>
      <ul>
        <li>
          <strong>Callback</strong> (ou <em>webhook</em>): &ldquo;eu te chamo quando terminar&rdquo;. Quem pede precisa
          expor um endereço para receber o aviso e tratar o aviso que nunca chega.
        </li>
        <li>
          <strong>Evento</strong> (<em>pub/sub</em>): quem publica avisa &ldquo;aconteceu X&rdquo;, e quem quiser reage.
          Quem publica não sabe quem reagiu, e rastrear um fluxo fica mais difícil.
        </li>
        <li>
          <strong>Fila</strong>: cada mensagem é um trabalho para um consumidor. Ela guarda o trabalho até ele ser feito
          e absorve picos. Em troca, você opera mais uma peça e precisa vigiar o tamanho dela.
        </li>
      </ul>
      <p>E custos que valem para as três:</p>
      <ul>
        <li>
          <strong>Consistência eventual:</strong> por um tempo, as partes do sistema discordam.
        </li>
        <li>
          <strong>Duplicidade:</strong> uma nova tentativa pode repetir o trabalho. O consumidor precisa aguentar a
          mesma mensagem duas vezes (idempotência).
        </li>
        <li>
          <strong>Acompanhamento:</strong> quando o trabalho principal é que demora (gerar um relatório), a API responde{' '}
          <code>202 Accepted</code> com um id, e a pessoa consulta o status depois.
        </li>
      </ul>
    </>
  )
}
