import { defineScene } from '@/features/system-design/lib/system-design-scene'
import type { TopicData, CodeExample } from '@/features/system-design/types/system-design'

export const percentileExample: CodeExample = {
  pseudocode: `tempos = ordenar(latencias_medidas)

p50 = tempos[teto(0,50 × tamanho(tempos)) - 1]
p99 = tempos[teto(0,99 × tamanho(tempos)) - 1]

vazao = chamadas_concluidas / segundos_medidos
em_andamento = vazao × media(tempos)          # lei de Little`,
  typescript: `function percentil(tempos: number[], p: number): number {
  const ordenados = [...tempos].sort((a, b) => a - b)
  const posicao = Math.ceil((p / 100) * ordenados.length) - 1

  return ordenados[Math.max(0, posicao)] ?? 0
}

const tempos = [...Array<number>(98).fill(100), 3000, 3000]

console.log(percentil(tempos, 50)) // 100
console.log(percentil(tempos, 99)) // 3000
console.log(tempos.reduce((soma, t) => soma + t, 0) / tempos.length) // 158: a média esconde a cauda`,
  php: `function percentil(array $tempos, float $p): float
{
    sort($tempos);
    $posicao = (int) ceil($p / 100 * count($tempos)) - 1;

    return $tempos[max(0, $posicao)];
}

$tempos = [...array_fill(0, 98, 100), 3000, 3000];

echo percentil($tempos, 50), PHP_EOL; // 100
echo percentil($tempos, 99), PHP_EOL; // 3000
echo array_sum($tempos) / count($tempos), PHP_EOL; // 158: a média esconde a cauda`,
  python: `import math

def percentil(tempos: list[float], p: float) -> float:
    ordenados = sorted(tempos)
    posicao = math.ceil(p / 100 * len(ordenados)) - 1
    return ordenados[max(0, posicao)]

tempos = [100] * 98 + [3000] * 2

print(percentil(tempos, 50))      # 100
print(percentil(tempos, 99))      # 3000
print(sum(tempos) / len(tempos))  # 158.0: a média esconde a cauda`,
}

export const latencyData: TopicData = {
  minutes: 11,
  goals: [
    { text: 'Diferenciar latência de vazão (throughput).', step: 3 },
    { text: 'Calcular quantas chamadas por segundo o servidor aguenta.', step: 4 },
    { text: 'Entender por que a latência explode quando o tráfego passa do limite.', step: 6 },
    { text: 'Ler percentis (p50, p99) em vez da média.', step: 9 },
  ],
  scene: defineScene({
    entities: {
      users: { label: 'Usuários', kind: 'client', g: [0, 4] },
      waiting: { label: 'Espera', kind: 'queue', g: [5, 0.5] },
      server: { label: 'Servidor', kind: 'server', g: [5, 4] },
      database: { label: 'Banco', kind: 'database', g: [9, 4] },
    },
    connections: {
      'users-server': { from: 'users', to: 'server' },
      'users-waiting': { from: 'users', to: 'waiting' },
      'waiting-server': { from: 'waiting', to: 'server' },
      'server-database': { from: 'server', to: 'database' },
    },
    steps: [
      {
        id: 'black-friday',
        kind: 'context',
        short: '20h05',
        title: 'Black Friday, 20h05',
        text: 'Até as 20h, a API da loja responde em 100 ms. Às 20h05, o tráfego sobe 50%, e cada chamada passa a levar 5 s. Nenhum erro aparece nos logs. Para entender o que aconteceu, você precisa de dois números: latência e vazão.',
        visible: ['users', 'server', 'database', 'users-server', 'server-database'],
        flows: [{ route: ['users', 'server', 'database'], roundTrip: true }],
        labels: { server: '0 erros' },
        metrics: [{ label: 'Latência', value: '≈ 5 s' }],
      },
      {
        id: 'single-call',
        kind: 'technique',
        short: 'latência',
        title: 'Latência é o tempo de uma chamada',
        text: 'Volte para as 20h, antes do pico. Latência é o tempo entre o pedido e a resposta. Aqui, 100 ms: 20 ms de rede, 30 ms de código no servidor e 50 ms de consulta no banco. É o número que a pessoa usuária sente.',
        visible: ['users', 'server', 'database', 'users-server', 'server-database'],
        flows: [{ route: ['users', 'server', 'database'], roundTrip: true }],
        labels: { 'users-server': 'rede 20 ms', server: 'código 30 ms', database: 'consulta 50 ms' },
        metrics: [{ label: 'Latência', value: '100 ms' }],
      },
      {
        id: 'throughput',
        kind: 'technique',
        short: 'vazão',
        title: 'Vazão é o que o sistema entrega',
        text: 'Vazão (throughput) é quantas chamadas o sistema termina por segundo. Se o servidor atende uma chamada por vez e cada uma leva 100 ms, ele termina 10 por segundo. A latência fala de uma chamada; a vazão, do sistema.',
        visible: ['users', 'server', 'database', 'users-server', 'server-database'],
        flows: [{ route: ['users', 'server', 'database'], roundTrip: true }],
        labels: { 'users-server': 'rede 20 ms', server: '1 por vez', database: 'consulta 50 ms' },
        metrics: [
          { label: 'Latência', value: '100 ms' },
          { label: 'Vazão', value: '10 req/s' },
        ],
        callout: {
          kind: 'good-to-know',
          text: 'Nos painéis de monitoramento, a vazão costuma aparecer como RPS (requisições por segundo) ou QPS (consultas por segundo).',
        },
      },
      {
        id: 'parallel',
        kind: 'technique',
        title: 'Mais trabalhadores, mais vazão',
        text: 'Com 4 threads, o servidor atende 4 chamadas ao mesmo tempo. A vazão sobe para 40 req/s, e a latência continua em 100 ms. É a lei de Little: chamadas em andamento = vazão × latência (4 = 40 × 0,1 s).',
        visible: ['users', 'server', 'database', 'users-server', 'server-database'],
        flows: [
          { route: ['users', 'server'], roundTrip: true },
          { route: ['users', 'server'], roundTrip: true },
          { route: ['users', 'server'], roundTrip: true },
          { route: ['users', 'server'], roundTrip: true },
        ],
        labels: { 'users-server': 'rede 20 ms', server: '4 threads', database: 'consulta 50 ms' },
        metrics: [
          { label: 'Latência', value: '100 ms' },
          { label: 'Vazão máxima', value: '40 req/s' },
        ],
        callout: {
          kind: 'key-idea',
          text: 'A lei de Little vale para qualquer fila: caixas de mercado, threads de um servidor, conexões com o banco. Saber dois dos números dá o terceiro.',
        },
      },
      {
        id: 'peak',
        kind: 'problem',
        title: 'Caso: chega o pico',
        text: 'Às 20h05, o tráfego sobe 50%: chegam 60 chamadas por segundo, mas o servidor só termina 40. As 20 que sobram a cada segundo esperam numa fila até uma thread ficar livre.',
        visible: [
          'users',
          'waiting',
          'server',
          'database',
          'users-waiting',
          'waiting-server',
          'server-database',
          'users-server',
        ],
        flows: [{ route: ['users', 'waiting', 'server'] }, { route: ['users', 'server'] }],
        labels: {
          'users-server': 'rede 20 ms',
          server: { text: '4 threads ocupadas', tone: 'alert' },
          waiting: { text: '+20 por segundo', tone: 'alert' },
          database: 'consulta 50 ms',
        },
        metrics: [
          { label: 'Chegam', value: '60 req/s' },
          { label: 'Vazão máxima', value: '40 req/s' },
        ],
      },
      {
        id: 'queue-grows',
        kind: 'problem',
        short: 'fila',
        title: 'Caso: a espera vira latência',
        text: 'A fila cresce 20 chamadas por segundo. Depois de 10 s, há 200 chamadas na frente, e cada nova chamada espera 5 s até começar. A latência que a pessoa sente é a espera mais os 100 ms de trabalho. São os 5 s das 20h05.',
        visible: [
          'users',
          'waiting',
          'server',
          'database',
          'users-waiting',
          'waiting-server',
          'server-database',
          'users-server',
        ],
        flows: [{ route: ['users', 'waiting', 'server'] }],
        labels: {
          'users-server': 'rede 20 ms',
          server: { text: '4 threads ocupadas', tone: 'alert' },
          waiting: { text: '200 na fila', tone: 'alert' },
          database: 'consulta 50 ms',
        },
        metrics: [
          { label: 'Na fila', value: '200' },
          { label: 'Latência', value: '≈ 5,1 s' },
        ],
        callout: {
          kind: 'key-idea',
          text: 'Nada quebrou, e por isso os logs não mostram erro. Um sistema acima do limite fica lento muito antes de falhar.',
        },
      },
      {
        id: 'capacity',
        kind: 'solution',
        title: 'Capacidade acima do pico',
        text: 'Com 8 threads, a vazão máxima sobe para 80 req/s, acima das 60 que chegam. A fila esvazia, e a latência volta a 100 ms. A lei de Little diz quanto é preciso: 60 req/s × 0,1 s = 6 chamadas em andamento, mais uma folga para o próximo pico.',
        visible: [
          'users',
          'waiting',
          'server',
          'database',
          'users-waiting',
          'waiting-server',
          'server-database',
          'users-server',
        ],
        flows: [
          { route: ['users', 'server'], roundTrip: true },
          { route: ['users', 'server'], roundTrip: true },
        ],
        labels: {
          'users-server': 'rede 20 ms',
          server: { text: '8 threads', tone: 'ok' },
          waiting: { text: '0 na fila', tone: 'ok' },
          database: 'consulta 50 ms',
        },
        metrics: [
          { label: 'Chegam', value: '60 req/s' },
          { label: 'Vazão máxima', value: '80 req/s' },
          { label: 'Latência', value: '100 ms' },
        ],
        callout: {
          kind: 'good-to-know',
          text: 'Mais threads só ajudam se o banco aguenta o dobro de consultas. Senão, o gargalo só muda de lugar: a fila passa a crescer na frente do banco.',
        },
      },
      {
        id: 'average',
        kind: 'problem',
        short: 'média',
        title: 'Caso: a média parece boa',
        text: 'Depois do pico, o painel mostra latência média de 158 ms, e o time relaxa. Mas as reclamações continuam: de cada 100 chamadas, 98 levam 100 ms, e 2 levam 3 s. A média mistura as duas e esconde quem teve azar.',
        visible: ['users', 'server', 'database', 'users-server', 'server-database'],
        flows: [{ route: ['users', 'server', 'database'], roundTrip: true }],
        labels: {
          'users-server': 'rede 20 ms',
          server: { text: 'média 158 ms', tone: 'alert' },
          database: 'consulta 50 ms',
        },
        metrics: [{ label: 'Média', value: '158 ms' }],
      },
      {
        id: 'percentiles',
        kind: 'solution',
        title: 'Olhar os percentis',
        text: 'Ordene os tempos. O p50 (a mediana) é o tempo que metade das chamadas não ultrapassa: 100 ms. O p99 é o tempo que 99% das chamadas não ultrapassam: 3 s. O p99 mostra a dor que a média escondia.',
        visible: ['users', 'server', 'database', 'users-server', 'server-database'],
        flows: [{ route: ['users', 'server', 'database'], roundTrip: true }],
        labels: {
          'users-server': 'rede 20 ms',
          server: { text: 'p50 100 ms', tone: 'ok' },
          users: { text: 'p99 3 s', tone: 'alert' },
          database: 'consulta 50 ms',
        },
        metrics: [
          { label: 'p50', value: '100 ms' },
          { label: 'p99', value: '3 s' },
          { label: 'Média', value: '158 ms' },
        ],
        callout: {
          kind: 'good-to-know',
          text: 'Times costumam escrever a meta de latência (o SLO) com um percentil, não com a média: "99% das chamadas abaixo de 300 ms".',
        },
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Dois números, duas perguntas',
        text: 'A latência é o que a pessoa sente; a vazão é o limite do sistema. Quando chega mais do que o sistema termina, a espera vira latência, sem nenhum erro.',
        visible: ['users', 'server', 'database', 'users-server', 'server-database'],
        labels: { 'users-server': 'rede 20 ms', server: 'código 30 ms', database: 'consulta 50 ms' },
        metrics: [
          { label: 'Latência', value: '100 ms' },
          { label: 'Vazão máxima', value: '80 req/s' },
        ],
        blocks: [
          {
            shape: 'comparison',
            columns: ['Latência', 'Vazão'],
            rows: [
              { label: 'Mede', values: ['o tempo de uma chamada', 'chamadas terminadas por segundo'] },
              { label: 'Quem sente', values: ['a pessoa que espera', 'o sistema inteiro'] },
              { label: 'Unidade', values: ['ms', 'req/s'] },
              { label: 'Acima do limite', values: ['cresce com a fila', 'trava no máximo'] },
            ],
          },
          {
            shape: 'checklist',
            points: [
              'Em andamento = vazão × latência (lei de Little).',
              'Capacidade abaixo do pico vira fila, e a fila vira latência.',
              'Leia o p99, não a média.',
            ],
          },
        ],
        upNext: 'o que acontece com a latência quando uma chamada depende de outras, uma atrás da outra.',
      },
    ],
  }),
  quiz: [
    {
      prompt: 'Um servidor atende 8 chamadas ao mesmo tempo, e cada uma leva 200 ms. Qual é a vazão máxima?',
      options: [
        {
          text: '40 req/s',
          explanation: 'Isso. Pela lei de Little, vazão = em andamento ÷ latência = 8 ÷ 0,2 s = 40 req/s.',
          correct: true,
        },
        {
          text: '1.600 req/s',
          explanation: 'Essa conta multiplica 8 por 200. A latência entra dividindo, e em segundos: 8 ÷ 0,2.',
        },
        {
          text: '8 req/s',
          explanation:
            'Seria verdade se cada chamada levasse 1 s. Com 200 ms, cada thread termina 5 chamadas por segundo.',
        },
      ],
    },
    {
      prompt: 'A latência média é 150 ms, mas há reclamações de lentidão. O que você olha primeiro?',
      options: [
        {
          text: 'A média do mês anterior.',
          explanation: 'Comparar médias não mostra a cauda. As chamadas lentas continuam escondidas.',
        },
        {
          text: 'O p99 da latência.',
          explanation: 'Isso. O p99 mostra o que as chamadas mais lentas sentem, e é delas que vêm as reclamações.',
          correct: true,
        },
        {
          text: 'O número de servidores.',
          explanation: 'Pode ser útil depois, mas antes você precisa confirmar onde e para quem a lentidão acontece.',
        },
      ],
    },
    {
      prompt: 'Chegam mais chamadas por segundo do que o sistema termina. O que acontece com a latência?',
      options: [
        {
          text: 'Fica igual; só a vazão muda.',
          explanation: 'A vazão já está no máximo. O excedente espera, e a espera entra na latência.',
        },
        {
          text: 'Diminui, porque o servidor fica aquecido.',
          explanation: 'Cache aquecido ajuda um pouco, mas não compensa uma fila que cresce a cada segundo.',
        },
        {
          text: 'Cresce enquanto o pico durar, porque a fila de espera aumenta.',
          explanation: 'Isso. Cada segundo acima do limite aumenta a fila, e cada chamada nova espera mais.',
          correct: true,
        },
      ],
    },
  ],
  resources: ['mdn-understanding-latency', 'latency-numbers-every-programmer-should-know'],
}
