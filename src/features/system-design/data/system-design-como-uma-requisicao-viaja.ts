import { definirCena } from '@/features/system-design/lib/system-design-cena'
import type { DadosTopico, ExemploCodigo } from '@/features/system-design/types/system-design'

export const exemploRequisicao: ExemploCodigo = {
  pseudocodigo: `inicio = agora()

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

export const dadosRequisicao: DadosTopico = {
  minutos: 12,
  objetivos: [
    { texto: 'Saber o que o DNS faz e por que a primeira visita é mais lenta.', passo: 2 },
    { texto: 'Entender por que abrir uma conexão custa idas e voltas na rede.', passo: 3 },
    { texto: 'Ver o que o servidor e o banco de dados fazem com a requisição.', passo: 4 },
    { texto: 'Somar o tempo de cada parada e achar a mais cara.', passo: 7 },
  ],
  cena: definirCena({
    entidades: {
      navegador: { rotulo: 'Navegador', tipo: 'cliente', g: [0, 4.5] },
      dns: { rotulo: 'DNS', tipo: 'dns', g: [0, -0.4] },
      servidor: { rotulo: 'Servidor', tipo: 'servidor', g: [4.5, 4.5] },
      banco: { rotulo: 'Banco', tipo: 'banco', g: [8.5, 4.5] },
    },
    conexoes: {
      'navegador-dns': { de: 'navegador', para: 'dns' },
      'navegador-servidor': { de: 'navegador', para: 'servidor' },
      'servidor-banco': { de: 'servidor', para: 'banco' },
    },
    passos: [
      {
        id: 'pedido',
        tipo: 'contexto',
        titulo: 'O clique vira uma requisição',
        texto:
          'Uma loja recebe reclamações de que o site está lento, mas os logs dizem que o servidor responde em 15 ms. Para achar o resto do tempo, siga uma requisição. Você digita loja.exemplo.com e aperta Enter. O navegador monta a requisição HTTP, mas ainda não sabe para onde mandar: ele tem um nome, e a rede só entende endereços IP.',
        visiveis: ['navegador'],
        rotulos: { navegador: 'GET /produto/42' },
        metricas: [{ rotulo: 'Total', valor: '0 ms' }],
      },
      {
        id: 'dns',
        tipo: 'tecnica',
        curto: 'DNS',
        titulo: 'Descobrir o endereço (DNS)',
        texto:
          'O DNS (Domain Name System) traduz um nome num endereço IP, como uma agenda de contatos. O navegador pergunta a um resolvedor, que consulta outros servidores até achar a resposta.',
        visiveis: ['navegador', 'dns', 'navegador-dns'],
        fluxos: [{ rota: ['navegador', 'dns'], idaEVolta: true }],
        rotulos: { dns: '→ 203.0.113.7', 'navegador-dns': 'DNS 30 ms' },
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Total', valor: '30 ms' },
        ],
        balao: {
          tipo: 'bom-saber',
          texto:
            'A resposta do DNS fica em cache pelo tempo que o dono do domínio define (o TTL). Na próxima visita, o navegador pula esta parada.',
        },
      },
      {
        id: 'conexao',
        tipo: 'tecnica',
        curto: 'conexão',
        titulo: 'Abrir a conexão (TCP e TLS)',
        texto:
          'Com o IP em mãos, o navegador abre uma conexão TCP com o servidor e depois negocia a criptografia do HTTPS (TLS). Cada negociação é uma ida e volta na rede antes de qualquer dado útil.',
        visiveis: ['navegador', 'dns', 'servidor', 'navegador-dns', 'navegador-servidor'],
        fluxos: [{ rota: ['navegador', 'servidor'], idaEVolta: true }],
        rotulos: { 'navegador-dns': 'DNS 30 ms', 'navegador-servidor': 'rede 60 ms' },
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Conexão', valor: '60 ms' },
          { rotulo: 'Total', valor: '90 ms' },
        ],
        balao: {
          tipo: 'bom-saber',
          texto:
            'O navegador mantém a conexão aberta e a reaproveita nas requisições seguintes ao mesmo servidor. As idas e voltas da negociação ficam só na primeira.',
        },
      },
      {
        id: 'servidor',
        tipo: 'tecnica',
        titulo: 'O servidor recebe a requisição',
        texto:
          'Com a conexão aberta, a requisição chega ao servidor. Ele lê o caminho pedido (/produto/42) e roda o código da loja que monta aquela página. É este trabalho que aparece nos logs do servidor.',
        visiveis: ['navegador', 'dns', 'servidor', 'navegador-dns', 'navegador-servidor'],
        fluxos: [{ rota: ['navegador', 'servidor'] }],
        rotulos: { 'navegador-dns': 'DNS 30 ms', 'navegador-servidor': 'rede 60 ms', servidor: 'código 15 ms' },
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Conexão', valor: '60 ms' },
          { rotulo: 'Servidor', valor: '15 ms' },
          { rotulo: 'Total', valor: '105 ms' },
        ],
      },
      {
        id: 'banco',
        tipo: 'tecnica',
        titulo: 'O servidor consulta o banco',
        texto:
          'Para montar a página do produto, o código busca preço e estoque no banco de dados. A consulta leva 25 ms.',
        visiveis: ['navegador', 'dns', 'servidor', 'banco', 'navegador-dns', 'navegador-servidor', 'servidor-banco'],
        fluxos: [{ rota: ['servidor', 'banco'], idaEVolta: true }],
        rotulos: {
          'navegador-dns': 'DNS 30 ms',
          'navegador-servidor': 'rede 60 ms',
          servidor: 'código 15 ms',
          banco: 'SELECT 25 ms',
        },
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Conexão', valor: '60 ms' },
          { rotulo: 'Servidor', valor: '15 ms' },
          { rotulo: 'Banco', valor: '25 ms' },
          { rotulo: 'Total', valor: '130 ms' },
        ],
      },
      {
        id: 'resposta',
        tipo: 'tecnica',
        titulo: 'A resposta volta',
        texto:
          'O servidor monta o HTML ou o JSON e manda de volta pela mesma conexão. O navegador ainda precisa desenhar a tela, mas a viagem pela rede terminou.',
        visiveis: ['navegador', 'dns', 'servidor', 'banco', 'navegador-dns', 'navegador-servidor', 'servidor-banco'],
        fluxos: [{ rota: ['servidor', 'navegador'], resposta: true }],
        rotulos: {
          'navegador-dns': 'DNS 30 ms',
          'navegador-servidor': 'rede 80 ms',
          servidor: 'código 15 ms',
          banco: 'SELECT 25 ms',
        },
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Conexão', valor: '60 ms' },
          { rotulo: 'Servidor', valor: '15 ms' },
          { rotulo: 'Banco', valor: '25 ms' },
          { rotulo: 'Resposta', valor: '20 ms' },
          { rotulo: 'Total', valor: '150 ms' },
        ],
      },
      {
        id: 'logs-enganam',
        tipo: 'problema',
        curto: 'logs',
        titulo: 'Caso: os logs dizem 15 ms',
        texto:
          'Volte às reclamações. O time olhou só os logs do servidor e viu 15 ms. Mas a pessoa espera 150 ms. Servidor e banco, juntos, gastam 40 ms. A rede (DNS, conexão e a volta) gasta 110 ms, e nenhum log do servidor mostra esse tempo.',
        visiveis: ['navegador', 'dns', 'servidor', 'banco', 'navegador-dns', 'navegador-servidor', 'servidor-banco'],
        rotulos: {
          'navegador-dns': { texto: 'DNS 30 ms', tom: 'alerta' },
          'navegador-servidor': { texto: 'rede 80 ms', tom: 'alerta' },
          servidor: { texto: 'código 15 ms', tom: 'ok' },
          banco: { texto: 'SELECT 25 ms', tom: 'ok' },
        },
        metricas: [
          { rotulo: 'Rede', valor: '110 ms' },
          { rotulo: 'Servidor + banco', valor: '40 ms' },
          { rotulo: 'Total', valor: '150 ms' },
        ],
        balao: {
          tipo: 'ideia-chave',
          texto:
            'Meça o caminho inteiro antes de otimizar. Aqui, deixar o código duas vezes mais rápido economiza 8 ms de 150.',
        },
      },
      {
        id: 'consulta-lenta',
        tipo: 'problema',
        curto: 'consulta',
        titulo: 'Caso: a consulta nova é lenta',
        texto:
          'A loja lança uma vitrine de "mais vendidos" na página do produto. A consulta nova ordena todos os pedidos da loja, e o banco passa a levar 400 ms. A rede continua igual, mas a página salta para mais de meio segundo.',
        visiveis: ['navegador', 'dns', 'servidor', 'banco', 'navegador-dns', 'navegador-servidor', 'servidor-banco'],
        fluxos: [{ rota: ['servidor', 'banco'], idaEVolta: true }],
        rotulos: {
          'navegador-dns': 'DNS 30 ms',
          'navegador-servidor': 'rede 80 ms',
          servidor: 'código 15 ms',
          banco: { texto: 'SELECT 400 ms', tom: 'alerta' },
        },
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Conexão', valor: '60 ms' },
          { rotulo: 'Servidor', valor: '15 ms' },
          { rotulo: 'Banco', valor: '400 ms' },
          { rotulo: 'Resposta', valor: '20 ms' },
          { rotulo: 'Total', valor: '525 ms' },
        ],
        balao: {
          tipo: 'ideia-chave',
          texto: 'Meça de novo depois de cada mudança. Ontem o gargalo era a rede; hoje é o banco.',
        },
      },
      {
        id: 'indice',
        tipo: 'solucao',
        curto: 'índice',
        titulo: 'Um índice na consulta',
        texto:
          'Um índice é como o índice de um livro: o banco vai direto às linhas certas, sem ler a tabela inteira. Com um índice nas colunas que a consulta filtra e ordena, ela volta a 25 ms.',
        visiveis: ['navegador', 'dns', 'servidor', 'banco', 'navegador-dns', 'navegador-servidor', 'servidor-banco'],
        fluxos: [{ rota: ['servidor', 'banco'], idaEVolta: true }],
        rotulos: {
          'navegador-dns': 'DNS 30 ms',
          'navegador-servidor': 'rede 80 ms',
          servidor: 'código 15 ms',
          banco: { texto: 'SELECT 25 ms', tom: 'ok' },
        },
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Conexão', valor: '60 ms' },
          { rotulo: 'Servidor', valor: '15 ms' },
          { rotulo: 'Banco', valor: '25 ms' },
          { rotulo: 'Resposta', valor: '20 ms' },
          { rotulo: 'Total', valor: '150 ms' },
        ],
        balao: {
          tipo: 'bom-saber',
          texto:
            'O comando EXPLAIN mostra como o banco vai rodar uma consulta, e se ela usa um índice ou lê a tabela inteira.',
        },
      },
      {
        id: 'longe',
        tipo: 'problema',
        titulo: 'Caso: o servidor está longe',
        texto:
          'A loja hospeda o servidor nos Estados Unidos, e quem compra está no Brasil. Cada ida e volta passa a custar 120 ms em vez de 30 ms. O código e o banco continuam iguais, mas a página salta para quase 400 ms.',
        visiveis: ['navegador', 'dns', 'servidor', 'banco', 'navegador-dns', 'navegador-servidor', 'servidor-banco'],
        posicoes: { servidor: [14, 4.5], banco: [18, 4.5] },
        fluxos: [{ rota: ['navegador', 'servidor'], idaEVolta: true }],
        rotulos: {
          'navegador-dns': 'DNS 30 ms',
          'navegador-servidor': { texto: 'rede 320 ms', tom: 'alerta' },
          servidor: 'EUA · código 15 ms',
          banco: 'SELECT 25 ms',
        },
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Conexão', valor: '240 ms' },
          { rotulo: 'Servidor', valor: '15 ms' },
          { rotulo: 'Banco', valor: '25 ms' },
          { rotulo: 'Resposta', valor: '80 ms' },
          { rotulo: 'Total', valor: '390 ms' },
        ],
        balao: {
          tipo: 'ideia-chave',
          texto:
            'A distância multiplica cada ida e volta. A conexão, que tem duas voltas, paga a distância duas vezes.',
        },
      },
      {
        id: 'perto',
        tipo: 'solucao',
        titulo: 'Levar o servidor para perto',
        texto:
          'A loja move o servidor para uma região no Brasil. A volta cai de 120 ms para 30 ms, e o total volta a 150 ms sem mudar uma linha de código.',
        visiveis: ['navegador', 'dns', 'servidor', 'banco', 'navegador-dns', 'navegador-servidor', 'servidor-banco'],
        fluxos: [{ rota: ['navegador', 'servidor'], idaEVolta: true }],
        rotulos: {
          'navegador-dns': 'DNS 30 ms',
          'navegador-servidor': { texto: 'rede 80 ms', tom: 'ok' },
          servidor: 'Brasil · código 15 ms',
          banco: 'SELECT 25 ms',
        },
        metricas: [
          { rotulo: 'DNS', valor: '30 ms' },
          { rotulo: 'Conexão', valor: '60 ms' },
          { rotulo: 'Servidor', valor: '15 ms' },
          { rotulo: 'Banco', valor: '25 ms' },
          { rotulo: 'Resposta', valor: '20 ms' },
          { rotulo: 'Total', valor: '150 ms' },
        ],
        balao: {
          tipo: 'bom-saber',
          texto:
            'Uma CDN (rede de distribuição de conteúdo) faz o mesmo com imagens e scripts: guarda cópias em servidores espalhados pelo mundo, perto de quem acessa.',
        },
      },
      {
        id: 'resumo',
        tipo: 'resumo',
        titulo: 'Para onde foi o tempo',
        texto: 'Dos 150 ms, só 40 ms foram o servidor e o banco trabalhando. O resto foi a requisição cruzando a rede.',
        visiveis: ['navegador', 'dns', 'servidor', 'banco', 'navegador-dns', 'navegador-servidor', 'servidor-banco'],
        rotulos: {
          'navegador-dns': 'DNS 30 ms',
          'navegador-servidor': 'rede 80 ms',
          servidor: 'código 15 ms',
          banco: 'SELECT 25 ms',
        },
        metricas: [
          { rotulo: 'Rede', valor: '110 ms' },
          { rotulo: 'Servidor + banco', valor: '40 ms' },
          { rotulo: 'Total', valor: '150 ms' },
        ],
        blocos: [
          {
            forma: 'checklist',
            pontos: [
              'O DNS troca o nome pelo endereço, e a resposta fica em cache.',
              'Abrir uma conexão custa idas e voltas: reaproveite a conexão.',
              'O servidor e o banco costumam ser a menor parte do tempo, até uma consulta sem índice aparecer.',
              'A distância multiplica cada ida e volta.',
            ],
          },
        ],
        aSeguir: 'o que acontece com esses 150 ms quando milhares de pessoas chegam ao mesmo tempo.',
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
      enunciado: 'Por que abrir uma conexão HTTPS custa tempo antes de qualquer dado útil?',
      alternativas: [
        {
          texto: 'O servidor consulta o banco antes de aceitar a conexão.',
          explicacao: 'O banco só entra depois, quando o código monta a resposta. A conexão não depende dele.',
        },
        {
          texto: 'O TCP e o TLS negociam com idas e voltas na rede, e cada volta paga a distância.',
          explicacao: 'Isso. São duas voltas antes do primeiro byte. Com o servidor longe, cada volta fica cara.',
          correta: true,
        },
        {
          texto: 'A criptografia deixa a página maior, e o download demora mais.',
          explicacao: 'O tamanho muda pouco. O custo está nas voltas da negociação, não no volume de dados.',
        },
      ],
    },
  ],
  recursos: ['designed-to-scale', 'mdn-visao-geral-do-http'],
}
