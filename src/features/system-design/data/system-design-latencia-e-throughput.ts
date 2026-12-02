import { definirCena } from '@/features/system-design/lib/system-design-cena'
import type { DadosTopico, ExemploCodigo } from '@/features/system-design/types/system-design'

export const exemploPercentil: ExemploCodigo = {
  pseudocodigo: `tempos = ordenar(latencias_medidas)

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

export const dadosLatencia: DadosTopico = {
  minutos: 11,
  objetivos: [
    { texto: 'Diferenciar latência de vazão (throughput).', passo: 3 },
    { texto: 'Calcular quantas chamadas por segundo o servidor aguenta.', passo: 4 },
    { texto: 'Entender por que a latência explode quando o tráfego passa do limite.', passo: 6 },
    { texto: 'Ler percentis (p50, p99) em vez da média.', passo: 9 },
  ],
  cena: definirCena({
    entidades: {
      usuarios: { rotulo: 'Usuários', tipo: 'cliente', g: [0, 4] },
      espera: { rotulo: 'Espera', tipo: 'fila', g: [5, 0.5] },
      servidor: { rotulo: 'Servidor', tipo: 'servidor', g: [5, 4] },
      banco: { rotulo: 'Banco', tipo: 'banco', g: [9, 4] },
    },
    conexoes: {
      'usuarios-servidor': { de: 'usuarios', para: 'servidor' },
      'usuarios-espera': { de: 'usuarios', para: 'espera' },
      'espera-servidor': { de: 'espera', para: 'servidor' },
      'servidor-banco': { de: 'servidor', para: 'banco' },
    },
    passos: [
      {
        id: 'black-friday',
        tipo: 'contexto',
        curto: '20h05',
        titulo: 'Black Friday, 20h05',
        texto:
          'Até as 20h, a API da loja responde em 100 ms. Às 20h05, o tráfego sobe 50%, e cada chamada passa a levar 5 s. Nenhum erro aparece nos logs. Para entender o que aconteceu, você precisa de dois números: latência e vazão.',
        visiveis: ['usuarios', 'servidor', 'banco', 'usuarios-servidor', 'servidor-banco'],
        fluxos: [{ rota: ['usuarios', 'servidor', 'banco'], idaEVolta: true }],
        rotulos: { servidor: '0 erros' },
        metricas: [{ rotulo: 'Latência', valor: '≈ 5 s' }],
      },
      {
        id: 'uma-chamada',
        tipo: 'tecnica',
        curto: 'latência',
        titulo: 'Latência é o tempo de uma chamada',
        texto:
          'Volte para as 20h, antes do pico. Latência é o tempo entre o pedido e a resposta. Aqui, 100 ms: 20 ms de rede, 30 ms de código no servidor e 50 ms de consulta no banco. É o número que a pessoa usuária sente.',
        visiveis: ['usuarios', 'servidor', 'banco', 'usuarios-servidor', 'servidor-banco'],
        fluxos: [{ rota: ['usuarios', 'servidor', 'banco'], idaEVolta: true }],
        rotulos: { 'usuarios-servidor': 'rede 20 ms', servidor: 'código 30 ms', banco: 'consulta 50 ms' },
        metricas: [{ rotulo: 'Latência', valor: '100 ms' }],
      },
      {
        id: 'vazao',
        tipo: 'tecnica',
        curto: 'vazão',
        titulo: 'Vazão é o que o sistema entrega',
        texto:
          'Vazão (throughput) é quantas chamadas o sistema termina por segundo. Se o servidor atende uma chamada por vez e cada uma leva 100 ms, ele termina 10 por segundo. A latência fala de uma chamada; a vazão, do sistema.',
        visiveis: ['usuarios', 'servidor', 'banco', 'usuarios-servidor', 'servidor-banco'],
        fluxos: [{ rota: ['usuarios', 'servidor', 'banco'], idaEVolta: true }],
        rotulos: { 'usuarios-servidor': 'rede 20 ms', servidor: '1 por vez', banco: 'consulta 50 ms' },
        metricas: [
          { rotulo: 'Latência', valor: '100 ms' },
          { rotulo: 'Vazão', valor: '10 req/s' },
        ],
        balao: {
          tipo: 'bom-saber',
          texto:
            'Nos painéis de monitoramento, a vazão costuma aparecer como RPS (requisições por segundo) ou QPS (consultas por segundo).',
        },
      },
      {
        id: 'paralelo',
        tipo: 'tecnica',
        titulo: 'Mais trabalhadores, mais vazão',
        texto:
          'Com 4 threads, o servidor atende 4 chamadas ao mesmo tempo. A vazão sobe para 40 req/s, e a latência continua em 100 ms. É a lei de Little: chamadas em andamento = vazão × latência (4 = 40 × 0,1 s).',
        visiveis: ['usuarios', 'servidor', 'banco', 'usuarios-servidor', 'servidor-banco'],
        fluxos: [
          { rota: ['usuarios', 'servidor'], idaEVolta: true },
          { rota: ['usuarios', 'servidor'], idaEVolta: true },
          { rota: ['usuarios', 'servidor'], idaEVolta: true },
          { rota: ['usuarios', 'servidor'], idaEVolta: true },
        ],
        rotulos: { 'usuarios-servidor': 'rede 20 ms', servidor: '4 threads', banco: 'consulta 50 ms' },
        metricas: [
          { rotulo: 'Latência', valor: '100 ms' },
          { rotulo: 'Vazão máxima', valor: '40 req/s' },
        ],
        balao: {
          tipo: 'ideia-chave',
          texto:
            'A lei de Little vale para qualquer fila: caixas de mercado, threads de um servidor, conexões com o banco. Saber dois dos números dá o terceiro.',
        },
      },
      {
        id: 'pico',
        tipo: 'problema',
        titulo: 'Caso: chega o pico',
        texto:
          'Às 20h05, o tráfego sobe 50%: chegam 60 chamadas por segundo, mas o servidor só termina 40. As 20 que sobram a cada segundo esperam numa fila até uma thread ficar livre.',
        visiveis: [
          'usuarios',
          'espera',
          'servidor',
          'banco',
          'usuarios-espera',
          'espera-servidor',
          'servidor-banco',
          'usuarios-servidor',
        ],
        fluxos: [{ rota: ['usuarios', 'espera', 'servidor'] }, { rota: ['usuarios', 'servidor'] }],
        rotulos: {
          'usuarios-servidor': 'rede 20 ms',
          servidor: { texto: '4 threads ocupadas', tom: 'alerta' },
          espera: { texto: '+20 por segundo', tom: 'alerta' },
          banco: 'consulta 50 ms',
        },
        metricas: [
          { rotulo: 'Chegam', valor: '60 req/s' },
          { rotulo: 'Vazão máxima', valor: '40 req/s' },
        ],
      },
      {
        id: 'fila-cresce',
        tipo: 'problema',
        curto: 'fila',
        titulo: 'Caso: a espera vira latência',
        texto:
          'A fila cresce 20 chamadas por segundo. Depois de 10 s, há 200 chamadas na frente, e cada nova chamada espera 5 s até começar. A latência que a pessoa sente é a espera mais os 100 ms de trabalho. São os 5 s das 20h05.',
        visiveis: [
          'usuarios',
          'espera',
          'servidor',
          'banco',
          'usuarios-espera',
          'espera-servidor',
          'servidor-banco',
          'usuarios-servidor',
        ],
        fluxos: [{ rota: ['usuarios', 'espera', 'servidor'] }],
        rotulos: {
          'usuarios-servidor': 'rede 20 ms',
          servidor: { texto: '4 threads ocupadas', tom: 'alerta' },
          espera: { texto: '200 na fila', tom: 'alerta' },
          banco: 'consulta 50 ms',
        },
        metricas: [
          { rotulo: 'Na fila', valor: '200' },
          { rotulo: 'Latência', valor: '≈ 5,1 s' },
        ],
        balao: {
          tipo: 'ideia-chave',
          texto:
            'Nada quebrou, e por isso os logs não mostram erro. Um sistema acima do limite fica lento muito antes de falhar.',
        },
      },
      {
        id: 'capacidade',
        tipo: 'solucao',
        titulo: 'Capacidade acima do pico',
        texto:
          'Com 8 threads, a vazão máxima sobe para 80 req/s, acima das 60 que chegam. A fila esvazia, e a latência volta a 100 ms. A lei de Little diz quanto é preciso: 60 req/s × 0,1 s = 6 chamadas em andamento, mais uma folga para o próximo pico.',
        visiveis: [
          'usuarios',
          'espera',
          'servidor',
          'banco',
          'usuarios-espera',
          'espera-servidor',
          'servidor-banco',
          'usuarios-servidor',
        ],
        fluxos: [
          { rota: ['usuarios', 'servidor'], idaEVolta: true },
          { rota: ['usuarios', 'servidor'], idaEVolta: true },
        ],
        rotulos: {
          'usuarios-servidor': 'rede 20 ms',
          servidor: { texto: '8 threads', tom: 'ok' },
          espera: { texto: '0 na fila', tom: 'ok' },
          banco: 'consulta 50 ms',
        },
        metricas: [
          { rotulo: 'Chegam', valor: '60 req/s' },
          { rotulo: 'Vazão máxima', valor: '80 req/s' },
          { rotulo: 'Latência', valor: '100 ms' },
        ],
        balao: {
          tipo: 'bom-saber',
          texto:
            'Mais threads só ajudam se o banco aguenta o dobro de consultas. Senão, o gargalo só muda de lugar: a fila passa a crescer na frente do banco.',
        },
      },
      {
        id: 'media',
        tipo: 'problema',
        curto: 'média',
        titulo: 'Caso: a média parece boa',
        texto:
          'Depois do pico, o painel mostra latência média de 158 ms, e o time relaxa. Mas as reclamações continuam: de cada 100 chamadas, 98 levam 100 ms, e 2 levam 3 s. A média mistura as duas e esconde quem teve azar.',
        visiveis: ['usuarios', 'servidor', 'banco', 'usuarios-servidor', 'servidor-banco'],
        fluxos: [{ rota: ['usuarios', 'servidor', 'banco'], idaEVolta: true }],
        rotulos: {
          'usuarios-servidor': 'rede 20 ms',
          servidor: { texto: 'média 158 ms', tom: 'alerta' },
          banco: 'consulta 50 ms',
        },
        metricas: [{ rotulo: 'Média', valor: '158 ms' }],
      },
      {
        id: 'percentis',
        tipo: 'solucao',
        titulo: 'Olhar os percentis',
        texto:
          'Ordene os tempos. O p50 (a mediana) é o tempo que metade das chamadas não ultrapassa: 100 ms. O p99 é o tempo que 99% das chamadas não ultrapassam: 3 s. O p99 mostra a dor que a média escondia.',
        visiveis: ['usuarios', 'servidor', 'banco', 'usuarios-servidor', 'servidor-banco'],
        fluxos: [{ rota: ['usuarios', 'servidor', 'banco'], idaEVolta: true }],
        rotulos: {
          'usuarios-servidor': 'rede 20 ms',
          servidor: { texto: 'p50 100 ms', tom: 'ok' },
          usuarios: { texto: 'p99 3 s', tom: 'alerta' },
          banco: 'consulta 50 ms',
        },
        metricas: [
          { rotulo: 'p50', valor: '100 ms' },
          { rotulo: 'p99', valor: '3 s' },
          { rotulo: 'Média', valor: '158 ms' },
        ],
        balao: {
          tipo: 'bom-saber',
          texto:
            'Times costumam escrever a meta de latência (o SLO) com um percentil, não com a média: "99% das chamadas abaixo de 300 ms".',
        },
      },
      {
        id: 'resumo',
        tipo: 'resumo',
        titulo: 'Dois números, duas perguntas',
        texto:
          'A latência é o que a pessoa sente; a vazão é o limite do sistema. Quando chega mais do que o sistema termina, a espera vira latência, sem nenhum erro.',
        visiveis: ['usuarios', 'servidor', 'banco', 'usuarios-servidor', 'servidor-banco'],
        rotulos: { 'usuarios-servidor': 'rede 20 ms', servidor: 'código 30 ms', banco: 'consulta 50 ms' },
        metricas: [
          { rotulo: 'Latência', valor: '100 ms' },
          { rotulo: 'Vazão máxima', valor: '80 req/s' },
        ],
        blocos: [
          {
            forma: 'comparacao',
            colunas: ['Latência', 'Vazão'],
            linhas: [
              { rotulo: 'Mede', valores: ['o tempo de uma chamada', 'chamadas terminadas por segundo'] },
              { rotulo: 'Quem sente', valores: ['a pessoa que espera', 'o sistema inteiro'] },
              { rotulo: 'Unidade', valores: ['ms', 'req/s'] },
              { rotulo: 'Acima do limite', valores: ['cresce com a fila', 'trava no máximo'] },
            ],
          },
          {
            forma: 'checklist',
            pontos: [
              'Em andamento = vazão × latência (lei de Little).',
              'Capacidade abaixo do pico vira fila, e a fila vira latência.',
              'Leia o p99, não a média.',
            ],
          },
        ],
        aSeguir: 'o que acontece com a latência quando uma chamada depende de outras, uma atrás da outra.',
      },
    ],
  }),
  questionario: [
    {
      enunciado: 'Um servidor atende 8 chamadas ao mesmo tempo, e cada uma leva 200 ms. Qual é a vazão máxima?',
      alternativas: [
        {
          texto: '40 req/s',
          explicacao: 'Isso. Pela lei de Little, vazão = em andamento ÷ latência = 8 ÷ 0,2 s = 40 req/s.',
          correta: true,
        },
        {
          texto: '1.600 req/s',
          explicacao: 'Essa conta multiplica 8 por 200. A latência entra dividindo, e em segundos: 8 ÷ 0,2.',
        },
        {
          texto: '8 req/s',
          explicacao:
            'Seria verdade se cada chamada levasse 1 s. Com 200 ms, cada thread termina 5 chamadas por segundo.',
        },
      ],
    },
    {
      enunciado: 'A latência média é 150 ms, mas há reclamações de lentidão. O que você olha primeiro?',
      alternativas: [
        {
          texto: 'A média do mês anterior.',
          explicacao: 'Comparar médias não mostra a cauda. As chamadas lentas continuam escondidas.',
        },
        {
          texto: 'O p99 da latência.',
          explicacao: 'Isso. O p99 mostra o que as chamadas mais lentas sentem, e é delas que vêm as reclamações.',
          correta: true,
        },
        {
          texto: 'O número de servidores.',
          explicacao: 'Pode ser útil depois, mas antes você precisa confirmar onde e para quem a lentidão acontece.',
        },
      ],
    },
    {
      enunciado: 'Chegam mais chamadas por segundo do que o sistema termina. O que acontece com a latência?',
      alternativas: [
        {
          texto: 'Fica igual; só a vazão muda.',
          explicacao: 'A vazão já está no máximo. O excedente espera, e a espera entra na latência.',
        },
        {
          texto: 'Diminui, porque o servidor fica aquecido.',
          explicacao: 'Cache aquecido ajuda um pouco, mas não compensa uma fila que cresce a cada segundo.',
        },
        {
          texto: 'Cresce enquanto o pico durar, porque a fila de espera aumenta.',
          explicacao: 'Isso. Cada segundo acima do limite aumenta a fila, e cada chamada nova espera mais.',
          correta: true,
        },
      ],
    },
  ],
  recursos: ['mdn-understanding-latency', 'latency-numbers-every-programmer-should-know'],
}
