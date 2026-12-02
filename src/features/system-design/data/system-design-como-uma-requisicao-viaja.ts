import { definirCena } from '@/features/system-design/lib/system-design-cena'
import type { DadosTopico, ExemploCodigo } from '@/features/system-design/types/system-design'

export const exemploRequisicao: ExemploCodigo = {
  pseudocodigo: `inicio = agora()

ip = dns.resolver("loja.exemplo.com")         # usa o cache, se houver
conexao = tcp.conectar(ip, 443)               # uma ida e volta
tls.negociar(conexao)                         # mais uma ida e volta
resposta = http.get(conexao, "/produto/42")   # load balancer → servidor → banco

imprimir(agora() - inicio)`,
  typescript: `// No navegador: a Navigation Timing API mede cada fase do carregamento da página.
const [navegacao] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]

const fases = {
  dns: navegacao.domainLookupEnd - navegacao.domainLookupStart,
  conexao: navegacao.connectEnd - navegacao.connectStart,
  espera: navegacao.responseStart - navegacao.requestStart,
  download: navegacao.responseEnd - navegacao.responseStart,
}

console.table(fases) // em milissegundos`,
  php: `$ch = curl_init('https://loja.exemplo.com/produto/42');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_exec($ch);

// Tempos acumulados desde o início, em segundos.
$fases = [
    'dns' => curl_getinfo($ch, CURLINFO_NAMELOOKUP_TIME),
    'conexao' => curl_getinfo($ch, CURLINFO_CONNECT_TIME),
    'tls' => curl_getinfo($ch, CURLINFO_APPCONNECT_TIME),
    'primeiro_byte' => curl_getinfo($ch, CURLINFO_STARTTRANSFER_TIME),
    'total' => curl_getinfo($ch, CURLINFO_TOTAL_TIME),
];

print_r($fases);`,
  python: `import socket
import ssl
import time

inicio = time.perf_counter()
ip = socket.gethostbyname("loja.exemplo.com")
dns = time.perf_counter()

conexao = socket.create_connection((ip, 443))
tcp = time.perf_counter()

ssl.create_default_context().wrap_socket(conexao, server_hostname="loja.exemplo.com")
tls = time.perf_counter()

print(f"DNS {(dns - inicio) * 1000:.0f} ms")
print(f"TCP {(tcp - dns) * 1000:.0f} ms")
print(f"TLS {(tls - tcp) * 1000:.0f} ms")`,
}

export const dadosRequisicao: DadosTopico = {
  minutos: 8,
  objetivos: [
    { texto: 'Saber o que o DNS faz e por que a primeira visita é mais lenta.', passo: 2 },
    { texto: 'Entender por que abrir uma conexão custa idas e voltas na rede.', passo: 3 },
    { texto: 'Ver onde entram o load balancer e o banco de dados.', passo: 4 },
    { texto: 'Somar o tempo de cada parada e achar a mais cara.', passo: 7 },
  ],
  cena: definirCena({
    entidades: {
      navegador: { rotulo: 'Navegador', tipo: 'cliente', g: [0, 4.5] },
      dns: { rotulo: 'DNS', tipo: 'dns', g: [0, 0.8] },
      balanceador: { rotulo: 'Load balancer', tipo: 'balanceador', g: [3.5, 4.5] },
      servidor: { rotulo: 'Servidor', tipo: 'servidor', g: [3.5, 1] },
      banco: { rotulo: 'Banco', tipo: 'banco', g: [3.5, -2.5] },
    },
    conexoes: {
      'navegador-dns': { de: 'navegador', para: 'dns' },
      'navegador-balanceador': { de: 'navegador', para: 'balanceador' },
      'balanceador-servidor': { de: 'balanceador', para: 'servidor' },
      'servidor-banco': { de: 'servidor', para: 'banco' },
    },
    passos: [
      {
        id: 'pedido',
        titulo: 'O clique vira uma requisição',
        texto:
          'Você digita loja.exemplo.com e aperta Enter. O navegador monta a requisição HTTP, mas ainda não sabe para onde mandar: ele tem um nome, e a rede só entende endereços IP.',
        visiveis: ['navegador'],
        metricas: [{ rotulo: 'Total', valor: '0 ms' }],
      },
      {
        id: 'dns',
        curto: 'DNS',
        titulo: 'Descobrir o endereço (DNS)',
        texto:
          'O DNS (Domain Name System) traduz um nome num endereço IP, como uma agenda de contatos. O navegador pergunta a um resolvedor, que consulta outros servidores até achar a resposta. A resposta fica em cache, então a próxima visita pula esta parada.',
        visiveis: ['navegador', 'dns', 'navegador-dns'],
        fluxos: [{ rota: ['navegador', 'dns'], idaEVolta: true }],
        rotulos: { dns: '→ 203.0.113.7' },
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Total', valor: '30 ms' },
        ],
      },
      {
        id: 'conexao',
        curto: 'conexão',
        titulo: 'Abrir a conexão (TCP e TLS)',
        texto:
          'Com o IP em mãos, o navegador abre uma conexão TCP e depois negocia a criptografia do HTTPS (TLS). Cada negociação é uma ida e volta na rede antes de qualquer dado útil. Quanto mais longe o destino, mais cara cada volta.',
        visiveis: ['navegador', 'dns', 'balanceador', 'navegador-dns', 'navegador-balanceador'],
        fluxos: [{ rota: ['navegador', 'balanceador'], idaEVolta: true }],
        rotulos: { balanceador: '203.0.113.7' },
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Conexão', valor: '60 ms' },
          { rotulo: 'Total', valor: '90 ms' },
        ],
      },
      {
        id: 'balanceador',
        titulo: 'O load balancer escolhe um servidor',
        texto:
          'O IP não aponta para um servidor, e sim para um load balancer (balanceador de carga). Ele recebe todas as requisições e repassa cada uma para um servidor saudável. Assim, vários servidores respondem por um endereço só.',
        visiveis: [
          'navegador',
          'dns',
          'balanceador',
          'servidor',
          'navegador-dns',
          'navegador-balanceador',
          'balanceador-servidor',
        ],
        fluxos: [{ rota: ['navegador', 'balanceador', 'servidor'] }],
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Conexão', valor: '60 ms' },
          { rotulo: 'Repasse', valor: '2 ms' },
          { rotulo: 'Total', valor: '92 ms' },
        ],
      },
      {
        id: 'banco',
        titulo: 'O servidor consulta o banco',
        texto:
          'O servidor roda o código da loja. Para montar a página do produto, ele busca preço e estoque no banco de dados. Uma consulta que usa um índice leva poucos milissegundos; sem índice, a mesma consulta pode levar segundos.',
        visiveis: [
          'navegador',
          'dns',
          'balanceador',
          'servidor',
          'banco',
          'navegador-dns',
          'navegador-balanceador',
          'balanceador-servidor',
          'servidor-banco',
        ],
        fluxos: [{ rota: ['servidor', 'banco'], idaEVolta: true }],
        rotulos: { banco: 'SELECT … 25 ms' },
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Conexão', valor: '60 ms' },
          { rotulo: 'Repasse', valor: '2 ms' },
          { rotulo: 'Servidor', valor: '15 ms' },
          { rotulo: 'Banco', valor: '25 ms' },
          { rotulo: 'Total', valor: '132 ms' },
        ],
      },
      {
        id: 'resposta',
        titulo: 'A resposta volta',
        texto:
          'O servidor monta o HTML ou o JSON e manda de volta pelo mesmo caminho. O navegador ainda precisa desenhar a tela, mas a viagem pela rede terminou.',
        visiveis: [
          'navegador',
          'dns',
          'balanceador',
          'servidor',
          'banco',
          'navegador-dns',
          'navegador-balanceador',
          'balanceador-servidor',
          'servidor-banco',
        ],
        fluxos: [{ rota: ['servidor', 'balanceador', 'navegador'], resposta: true }],
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Conexão', valor: '60 ms' },
          { rotulo: 'Repasse', valor: '2 ms' },
          { rotulo: 'Servidor', valor: '15 ms' },
          { rotulo: 'Banco', valor: '25 ms' },
          { rotulo: 'Resposta', valor: '20 ms' },
          { rotulo: 'Total', valor: '152 ms' },
        ],
      },
      {
        id: 'onde-o-tempo-foi',
        titulo: 'Onde o tempo foi',
        texto:
          'Some as paradas. Servidor e banco, juntos, gastam 40 ms. A rede (DNS, conexão, repasse e a volta) gasta 112 ms. Por isso, olhar só o servidor não explica a lentidão: meça o caminho inteiro.',
        visiveis: [
          'navegador',
          'dns',
          'balanceador',
          'servidor',
          'banco',
          'navegador-dns',
          'navegador-balanceador',
          'balanceador-servidor',
          'servidor-banco',
        ],
        rotulos: { navegador: 'rede: 112 ms', servidor: 'código + banco: 40 ms' },
        metricas: [
          { rotulo: 'Rede', valor: '112 ms' },
          { rotulo: 'Servidor + banco', valor: '40 ms' },
          { rotulo: 'Total', valor: '152 ms' },
        ],
      },
    ],
  }),
  questionario: [
    {
      enunciado: 'O servidor responde em 15 ms, mas a pessoa usuária espera 150 ms. Qual é o primeiro passo?',
      alternativas: [
        {
          texto: 'Otimizar a consulta ao banco.',
          explicacao:
            'O banco pode nem ser o problema. Sem medir, você otimiza uma parada que talvez gaste pouco do tempo total.',
        },
        {
          texto: 'Medir o tempo de cada parada do caminho.',
          explicacao: 'Isso. A medida mostra onde o tempo foi, e só então você decide o que atacar.',
          correta: true,
        },
        {
          texto: 'Trocar o servidor por um com mais CPU.',
          explicacao: 'O servidor já responde em 15 ms. Mais CPU não reduz o tempo de rede, que é a maior parte.',
        },
      ],
    },
    {
      enunciado: 'Por que a segunda visita a um site costuma ser mais rápida que a primeira?',
      alternativas: [
        {
          texto: 'O endereço já está no cache de DNS, e a conexão pode ser reaproveitada.',
          explicacao: 'Isso. As paradas de DNS e de conexão saem do caminho, e elas são boa parte do tempo de rede.',
          correta: true,
        },
        {
          texto: 'O servidor reconhece a pessoa e responde mais rápido.',
          explicacao: 'O servidor faz o mesmo trabalho. A diferença está nas paradas antes de chegar nele.',
        },
        {
          texto: 'O banco de dados guarda a página pronta.',
          explicacao:
            'Um cache de página pode existir, mas não é o motivo geral. A diferença comum vem do DNS e da conexão.',
        },
      ],
    },
    {
      enunciado: 'O IP que o DNS devolve aponta para um load balancer. O que isso permite?',
      alternativas: [
        {
          texto: 'Dispensar o banco de dados.',
          explicacao: 'O load balancer só distribui requisições. Os dados continuam no banco.',
        },
        {
          texto: 'Pular a negociação do TLS.',
          explicacao: 'A conexão segura continua necessária. Muitas vezes é o próprio load balancer que faz o TLS.',
        },
        {
          texto: 'Adicionar ou trocar servidores sem mudar o endereço que o cliente usa.',
          explicacao: 'Isso. O cliente conhece um endereço só, e atrás dele os servidores podem mudar.',
          correta: true,
        },
      ],
    },
  ],
  recursos: ['designed-to-scale', 'mdn-visao-geral-do-http'],
}
