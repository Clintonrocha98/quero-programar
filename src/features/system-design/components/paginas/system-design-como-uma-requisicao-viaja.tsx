import { CodigoEmAbas } from '@/features/system-design/components/codigo-em-abas'
import { exemploRequisicao } from '@/features/system-design/data/system-design-como-uma-requisicao-viaja'

export function RequisicaoGancho() {
  return (
    <>
      <p>
        Uma loja on-line recebe reclamações: &ldquo;o site está lento&rdquo;. O time abre os logs do servidor e vê que
        ele responde em 15 ms. Então, onde foi parar o resto do tempo?
      </p>
      <p>
        Entre o clique e a resposta, a requisição passa por várias paradas, e cada uma cobra o seu tempo. Para achar a
        parada lenta, primeiro você precisa conhecer o caminho.
      </p>
    </>
  )
}

export function RequisicaoCodigo() {
  return (
    <>
      <p>
        Dá para medir cada parada. No servidor, o cURL informa o tempo de cada fase de uma chamada. No navegador, a{' '}
        <strong>Navigation Timing API</strong> faz o mesmo para a página que acabou de carregar.
      </p>
      <CodigoEmAbas exemplo={exemploRequisicao} />
      <p>
        A fase de <strong>espera</strong> (do envio da requisição ao primeiro byte da resposta) junta o load balancer, o
        servidor e o banco. Se ela é pequena e o total é grande, o problema está na rede, não no código.
      </p>
    </>
  )
}

export function RequisicaoMundoReal() {
  return (
    <>
      <p>
        Cenário ilustrativo, com números aproximados. Uma loja brasileira hospeda o servidor nos Estados Unidos, na
        costa leste. Do Brasil até lá, cada ida e volta na rede leva cerca de 120 ms. Abrir a conexão (TCP e TLS) custa
        duas voltas: 240 ms antes do primeiro byte. O servidor responde em 15 ms.
      </p>
      <p>
        O time passa uma semana otimizando consultas e ganha 10 ms. Depois, coloca uma <strong>CDN</strong> (rede de
        servidores espalhados pelo mundo, perto de quem acessa) na frente do site. A conexão passa a ser aberta em São
        Paulo, e cada volta cai para cerca de 10 ms. A página fica mais de 200 ms mais rápida sem mudar uma linha de
        código da loja.
      </p>
      <p>A lição: meça o caminho inteiro antes de escolher o que otimizar.</p>
    </>
  )
}

export function RequisicaoTradeOffs() {
  return (
    <ul>
      <li>
        <strong>Tempo de vida do DNS (TTL).</strong> Um TTL alto deixa a resposta em cache por mais tempo e acelera as
        visitas. O preço: quando você troca o IP do site, parte das pessoas continua indo ao endereço antigo até o cache
        expirar.
      </li>
      <li>
        <strong>Load balancer.</strong> Ele é mais uma parada (custa pouco, cerca de 1 ms) e mais uma peça que pode
        falhar. Em troca, você adiciona servidores e faz deploy sem tirar o site do ar.
      </li>
      <li>
        <strong>Reaproveitar a conexão.</strong> Com <em>keep-alive</em> e HTTP/2, o navegador paga o TCP e o TLS uma
        vez e manda várias requisições pela mesma conexão. O preço: cada conexão aberta ocupa memória no servidor.
      </li>
    </ul>
  )
}
