import { defineScene } from '@/features/system-design/lib/system-design-scene'
import type { TopicData, CodeExample } from '@/features/system-design/types/system-design'

export const requestExample: CodeExample = {
  pseudocode: `inicio = agora()

ip = dns.resolver("loja.exemplo.com")         # usa o cache, se houver
conexao = tcp.conectar(ip, 443)               # uma ida e volta
tls.negociar(conexao)                         # mais uma ida e volta
resposta = http.get(conexao, "/produto/42")   # servidor → banco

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

export const requestData: TopicData = {
  minutes: 12,
  goals: [
    { text: 'Saber o que o DNS faz e por que a primeira visita é mais lenta.', step: 2 },
    { text: 'Entender por que abrir uma conexão custa idas e voltas na rede.', step: 3 },
    { text: 'Ver o que o servidor e o banco de dados fazem com a requisição.', step: 4 },
    { text: 'Somar o tempo de cada parada e achar a mais cara.', step: 7 },
  ],
  scene: defineScene({
    entities: {
      browser: { label: 'Navegador', kind: 'client', g: [0, 4.5] },
      dns: { label: 'DNS', kind: 'dns', g: [0, -0.4] },
      server: { label: 'Servidor', kind: 'server', g: [4.5, 4.5] },
      database: { label: 'Banco', kind: 'database', g: [8.5, 4.5] },
    },
    connections: {
      'browser-dns': { from: 'browser', to: 'dns' },
      'browser-server': { from: 'browser', to: 'server' },
      'server-database': { from: 'server', to: 'database' },
    },
    steps: [
      {
        id: 'order',
        kind: 'context',
        title: 'O clique vira uma requisição',
        text: 'Uma loja recebe reclamações de que o site está lento, mas os logs dizem que o servidor responde em 15 ms. Para achar o resto do tempo, siga uma requisição. Você digita loja.exemplo.com e aperta Enter. O navegador monta a requisição HTTP, mas ainda não sabe para onde mandar: ele tem um nome, e a rede só entende endereços IP.',
        visible: ['browser'],
        labels: { browser: 'GET /produto/42' },
        metrics: [{ label: 'Total', value: '0 ms' }],
      },
      {
        id: 'dns',
        kind: 'technique',
        short: 'DNS',
        title: 'Descobrir o endereço (DNS)',
        text: 'O DNS (Domain Name System) traduz um nome num endereço IP, como uma agenda de contatos. O navegador pergunta a um resolvedor, que consulta outros servidores até achar a resposta.',
        visible: ['browser', 'dns', 'browser-dns'],
        flows: [{ route: ['browser', 'dns'], roundTrip: true }],
        labels: { dns: '→ 203.0.113.7', 'browser-dns': 'DNS 30 ms' },
        metrics: [
          { label: 'DNS', value: '30 ms' },
          { label: 'Total', value: '30 ms' },
        ],
        callout: {
          kind: 'good-to-know',
          text: 'A resposta do DNS fica em cache pelo tempo que o dono do domínio define (o TTL). Na próxima visita, o navegador pula esta parada.',
        },
      },
      {
        id: 'connection',
        kind: 'technique',
        short: 'conexão',
        title: 'Abrir a conexão (TCP e TLS)',
        text: 'Com o IP em mãos, o navegador abre uma conexão TCP com o servidor e depois negocia a criptografia do HTTPS (TLS). Cada negociação é uma ida e volta na rede antes de qualquer dado útil.',
        visible: ['browser', 'dns', 'server', 'browser-dns', 'browser-server'],
        flows: [{ route: ['browser', 'server'], roundTrip: true }],
        labels: { 'browser-dns': 'DNS 30 ms', 'browser-server': 'rede 60 ms' },
        metrics: [
          { label: 'DNS', value: '30 ms' },
          { label: 'Conexão', value: '60 ms' },
          { label: 'Total', value: '90 ms' },
        ],
        callout: {
          kind: 'good-to-know',
          text: 'O navegador mantém a conexão aberta e a reaproveita nas requisições seguintes ao mesmo servidor. As idas e voltas da negociação ficam só na primeira.',
        },
      },
      {
        id: 'server',
        kind: 'technique',
        title: 'O servidor recebe a requisição',
        text: 'Com a conexão aberta, a requisição chega ao servidor. Ele lê o caminho pedido (/produto/42) e roda o código da loja que monta aquela página. É este trabalho que aparece nos logs do servidor.',
        visible: ['browser', 'dns', 'server', 'browser-dns', 'browser-server'],
        flows: [{ route: ['browser', 'server'] }],
        labels: { 'browser-dns': 'DNS 30 ms', 'browser-server': 'rede 60 ms', server: 'código 15 ms' },
        metrics: [
          { label: 'DNS', value: '30 ms' },
          { label: 'Conexão', value: '60 ms' },
          { label: 'Servidor', value: '15 ms' },
          { label: 'Total', value: '105 ms' },
        ],
      },
      {
        id: 'database',
        kind: 'technique',
        title: 'O servidor consulta o banco',
        text: 'Para montar a página do produto, o código busca preço e estoque no banco de dados. A consulta leva 25 ms.',
        visible: ['browser', 'dns', 'server', 'database', 'browser-dns', 'browser-server', 'server-database'],
        flows: [{ route: ['server', 'database'], roundTrip: true }],
        labels: {
          'browser-dns': 'DNS 30 ms',
          'browser-server': 'rede 60 ms',
          server: 'código 15 ms',
          database: 'SELECT 25 ms',
        },
        metrics: [
          { label: 'DNS', value: '30 ms' },
          { label: 'Conexão', value: '60 ms' },
          { label: 'Servidor', value: '15 ms' },
          { label: 'Banco', value: '25 ms' },
          { label: 'Total', value: '130 ms' },
        ],
      },
      {
        id: 'response',
        kind: 'technique',
        title: 'A resposta volta',
        text: 'O servidor monta o HTML ou o JSON e manda de volta pela mesma conexão. O navegador ainda precisa desenhar a tela, mas a viagem pela rede terminou.',
        visible: ['browser', 'dns', 'server', 'database', 'browser-dns', 'browser-server', 'server-database'],
        flows: [{ route: ['server', 'browser'], response: true }],
        labels: {
          'browser-dns': 'DNS 30 ms',
          'browser-server': 'rede 80 ms',
          server: 'código 15 ms',
          database: 'SELECT 25 ms',
        },
        metrics: [
          { label: 'DNS', value: '30 ms' },
          { label: 'Conexão', value: '60 ms' },
          { label: 'Servidor', value: '15 ms' },
          { label: 'Banco', value: '25 ms' },
          { label: 'Resposta', value: '20 ms' },
          { label: 'Total', value: '150 ms' },
        ],
      },
      {
        id: 'misleading-logs',
        kind: 'problem',
        short: 'logs',
        title: 'Caso: os logs dizem 15 ms',
        text: 'Volte às reclamações. O time olhou só os logs do servidor e viu 15 ms. Mas a pessoa espera 150 ms. Servidor e banco, juntos, gastam 40 ms. A rede (DNS, conexão e a volta) gasta 110 ms, e nenhum log do servidor mostra esse tempo.',
        visible: ['browser', 'dns', 'server', 'database', 'browser-dns', 'browser-server', 'server-database'],
        labels: {
          'browser-dns': { text: 'DNS 30 ms', tone: 'alert' },
          'browser-server': { text: 'rede 80 ms', tone: 'alert' },
          server: { text: 'código 15 ms', tone: 'ok' },
          database: { text: 'SELECT 25 ms', tone: 'ok' },
        },
        metrics: [
          { label: 'Rede', value: '110 ms' },
          { label: 'Servidor + banco', value: '40 ms' },
          { label: 'Total', value: '150 ms' },
        ],
        callout: {
          kind: 'key-idea',
          text: 'Meça o caminho inteiro antes de otimizar. Aqui, deixar o código duas vezes mais rápido economiza 8 ms de 150.',
        },
      },
      {
        id: 'slow-query',
        kind: 'problem',
        short: 'consulta',
        title: 'Caso: a consulta nova é lenta',
        text: 'A loja lança uma vitrine de "mais vendidos" na página do produto. A consulta nova ordena todos os pedidos da loja, e o banco passa a levar 400 ms. A rede continua igual, mas a página salta para mais de meio segundo.',
        visible: ['browser', 'dns', 'server', 'database', 'browser-dns', 'browser-server', 'server-database'],
        flows: [{ route: ['server', 'database'], roundTrip: true }],
        labels: {
          'browser-dns': 'DNS 30 ms',
          'browser-server': 'rede 80 ms',
          server: 'código 15 ms',
          database: { text: 'SELECT 400 ms', tone: 'alert' },
        },
        metrics: [
          { label: 'DNS', value: '30 ms' },
          { label: 'Conexão', value: '60 ms' },
          { label: 'Servidor', value: '15 ms' },
          { label: 'Banco', value: '400 ms' },
          { label: 'Resposta', value: '20 ms' },
          { label: 'Total', value: '525 ms' },
        ],
        callout: {
          kind: 'key-idea',
          text: 'Meça de novo depois de cada mudança. Ontem o gargalo era a rede; hoje é o banco.',
        },
      },
      {
        id: 'index',
        kind: 'solution',
        short: 'índice',
        title: 'Um índice na consulta',
        text: 'Um índice é como o índice de um livro: o banco vai direto às linhas certas, sem ler a tabela inteira. Com um índice nas colunas que a consulta filtra e ordena, ela volta a 25 ms.',
        visible: ['browser', 'dns', 'server', 'database', 'browser-dns', 'browser-server', 'server-database'],
        flows: [{ route: ['server', 'database'], roundTrip: true }],
        labels: {
          'browser-dns': 'DNS 30 ms',
          'browser-server': 'rede 80 ms',
          server: 'código 15 ms',
          database: { text: 'SELECT 25 ms', tone: 'ok' },
        },
        metrics: [
          { label: 'DNS', value: '30 ms' },
          { label: 'Conexão', value: '60 ms' },
          { label: 'Servidor', value: '15 ms' },
          { label: 'Banco', value: '25 ms' },
          { label: 'Resposta', value: '20 ms' },
          { label: 'Total', value: '150 ms' },
        ],
        callout: {
          kind: 'good-to-know',
          text: 'O comando EXPLAIN mostra como o banco vai rodar uma consulta, e se ela usa um índice ou lê a tabela inteira.',
        },
      },
      {
        id: 'far',
        kind: 'problem',
        title: 'Caso: o servidor está longe',
        text: 'A loja hospeda o servidor nos Estados Unidos, e quem compra está no Brasil. Cada ida e volta passa a custar 120 ms em vez de 30 ms. O código e o banco continuam iguais, mas a página salta para quase 400 ms.',
        visible: ['browser', 'dns', 'server', 'database', 'browser-dns', 'browser-server', 'server-database'],
        positions: { server: [14, 4.5], database: [18, 4.5] },
        flows: [{ route: ['browser', 'server'], roundTrip: true }],
        labels: {
          'browser-dns': 'DNS 30 ms',
          'browser-server': { text: 'rede 320 ms', tone: 'alert' },
          server: 'EUA · código 15 ms',
          database: 'SELECT 25 ms',
        },
        metrics: [
          { label: 'DNS', value: '30 ms' },
          { label: 'Conexão', value: '240 ms' },
          { label: 'Servidor', value: '15 ms' },
          { label: 'Banco', value: '25 ms' },
          { label: 'Resposta', value: '80 ms' },
          { label: 'Total', value: '390 ms' },
        ],
        callout: {
          kind: 'key-idea',
          text: 'A distância multiplica cada ida e volta. A conexão, que tem duas voltas, paga a distância duas vezes.',
        },
      },
      {
        id: 'near',
        kind: 'solution',
        title: 'Levar o servidor para perto',
        text: 'A loja move o servidor para uma região no Brasil. A volta cai de 120 ms para 30 ms, e o total volta a 150 ms sem mudar uma linha de código.',
        visible: ['browser', 'dns', 'server', 'database', 'browser-dns', 'browser-server', 'server-database'],
        flows: [{ route: ['browser', 'server'], roundTrip: true }],
        labels: {
          'browser-dns': 'DNS 30 ms',
          'browser-server': { text: 'rede 80 ms', tone: 'ok' },
          server: 'Brasil · código 15 ms',
          database: 'SELECT 25 ms',
        },
        metrics: [
          { label: 'DNS', value: '30 ms' },
          { label: 'Conexão', value: '60 ms' },
          { label: 'Servidor', value: '15 ms' },
          { label: 'Banco', value: '25 ms' },
          { label: 'Resposta', value: '20 ms' },
          { label: 'Total', value: '150 ms' },
        ],
        callout: {
          kind: 'good-to-know',
          text: 'Uma CDN (rede de distribuição de conteúdo) faz o mesmo com imagens e scripts: guarda cópias em servidores espalhados pelo mundo, perto de quem acessa.',
        },
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Para onde foi o tempo',
        text: 'Dos 150 ms, só 40 ms foram o servidor e o banco trabalhando. O resto foi a requisição cruzando a rede.',
        visible: ['browser', 'dns', 'server', 'database', 'browser-dns', 'browser-server', 'server-database'],
        labels: {
          'browser-dns': 'DNS 30 ms',
          'browser-server': 'rede 80 ms',
          server: 'código 15 ms',
          database: 'SELECT 25 ms',
        },
        metrics: [
          { label: 'Rede', value: '110 ms' },
          { label: 'Servidor + banco', value: '40 ms' },
          { label: 'Total', value: '150 ms' },
        ],
        blocks: [
          {
            shape: 'checklist',
            points: [
              'O DNS troca o nome pelo endereço, e a resposta fica em cache.',
              'Abrir uma conexão custa idas e voltas: reaproveite a conexão.',
              'O servidor e o banco costumam ser a menor parte do tempo, até uma consulta sem índice aparecer.',
              'A distância multiplica cada ida e volta.',
            ],
          },
        ],
        upNext: 'o que acontece com esses 150 ms quando milhares de pessoas chegam ao mesmo tempo.',
      },
    ],
  }),
  quiz: [
    {
      prompt: 'O servidor responde em 15 ms, mas a pessoa usuária espera 150 ms. Qual é o primeiro passo?',
      options: [
        {
          text: 'Otimizar a consulta ao banco.',
          explanation:
            'O banco pode nem ser o problema. Sem medir, você otimiza uma parada que talvez gaste pouco do tempo total.',
        },
        {
          text: 'Medir o tempo de cada parada do caminho.',
          explanation: 'Isso. A medida mostra onde o tempo foi, e só então você decide o que atacar.',
          correct: true,
        },
        {
          text: 'Trocar o servidor por um com mais CPU.',
          explanation: 'O servidor já responde em 15 ms. Mais CPU não reduz o tempo de rede, que é a maior parte.',
        },
      ],
    },
    {
      prompt: 'Por que a segunda visita a um site costuma ser mais rápida que a primeira?',
      options: [
        {
          text: 'O endereço já está no cache de DNS, e a conexão pode ser reaproveitada.',
          explanation: 'Isso. As paradas de DNS e de conexão saem do caminho, e elas são boa parte do tempo de rede.',
          correct: true,
        },
        {
          text: 'O servidor reconhece a pessoa e responde mais rápido.',
          explanation: 'O servidor faz o mesmo trabalho. A diferença está nas paradas antes de chegar nele.',
        },
        {
          text: 'O banco de dados guarda a página pronta.',
          explanation:
            'Um cache de página pode existir, mas não é o motivo geral. A diferença comum vem do DNS e da conexão.',
        },
      ],
    },
    {
      prompt: 'Por que abrir uma conexão HTTPS custa tempo antes de qualquer dado útil?',
      options: [
        {
          text: 'O servidor consulta o banco antes de aceitar a conexão.',
          explanation: 'O banco só entra depois, quando o código monta a resposta. A conexão não depende dele.',
        },
        {
          text: 'O TCP e o TLS negociam com idas e voltas na rede, e cada volta paga a distância.',
          explanation: 'Isso. São duas voltas antes do primeiro byte. Com o servidor longe, cada volta fica cara.',
          correct: true,
        },
        {
          text: 'A criptografia deixa a página maior, e o download demora mais.',
          explanation: 'O tamanho muda pouco. O custo está nas voltas da negociação, não no volume de dados.',
        },
      ],
    },
  ],
  resources: ['designed-to-scale', 'mdn-visao-geral-do-http'],
}
