import { defineScene } from '@/features/system-design/lib/system-design-scene'
import type { TopicData, CodeExample } from '@/features/system-design/types/system-design'

export const syncExample: CodeExample = {
  pseudocode: `funcao finalizar_compra(pedido):
    pagamento = cobrar(pedido)           # espera 300 ms
    reserva = reservar_estoque(pedido)   # espera 50 ms
    enviar_email(pedido)                 # espera 150 ms (ou 4 s num dia ruim)
    retornar { pagamento, reserva }      # total: a soma das esperas`,
  typescript: `async function finalizarCompra(pedido: Pedido): Promise<Resultado> {
  const pagamento = await cobrar(pedido) // 300 ms
  const reserva = await reservarEstoque(pedido) // 50 ms
  await enviarEmail(pedido) // 150 ms
  return { pagamento, reserva } // total: 500 ms
}

async function finalizarCompraEmParalelo(pedido: Pedido): Promise<Resultado> {
  // Pagamento e estoque não dependem um do outro: rodam juntos e custam o tempo do mais lento.
  const [pagamento, reserva] = await Promise.all([cobrar(pedido), reservarEstoque(pedido)])
  await enviarEmail(pedido) // ainda segura a resposta
  return { pagamento, reserva } // total: 300 + 150 = 450 ms
}`,
  php: `function finalizarCompra(Pedido $pedido): array
{
    $pagamento = cobrar($pedido);          // 300 ms
    $reserva = reservarEstoque($pedido);   // 50 ms
    enviarEmail($pedido);                  // 150 ms, ou 4 s num dia ruim

    return ['pagamento' => $pagamento, 'reserva' => $reserva]; // total: 500 ms
}`,
  python: `import asyncio

async def finalizar_compra(pedido):
    pagamento = await cobrar(pedido)          # 300 ms
    reserva = await reservar_estoque(pedido)  # 50 ms
    await enviar_email(pedido)                # 150 ms
    return pagamento, reserva                 # total: 500 ms

async def finalizar_compra_em_paralelo(pedido):
    pagamento, reserva = await asyncio.gather(cobrar(pedido), reservar_estoque(pedido))
    await enviar_email(pedido)                # ainda segura a resposta
    return pagamento, reserva                 # total: 300 + 150 = 450 ms`,
}

const everything = [
  'client',
  'orders',
  'payment',
  'inventory',
  'email',
  'client-orders',
  'orders-payment',
  'orders-inventory',
  'orders-email',
] as const

const fullChain = ['client', 'orders', 'payment', 'orders', 'inventory', 'orders', 'email', 'orders', 'client'] as const

export const syncData: TopicData = {
  minutes: 9,
  goals: [
    { text: 'Ver como uma cadeia de chamadas soma as latências.', step: 3 },
    { text: 'Entender por que a dependência mais lenta dita o tempo de todas.', step: 4 },
    { text: 'Calcular a disponibilidade de uma cadeia.', step: 5 },
    { text: 'Saber quando síncrono é a escolha certa.', step: 6 },
  ],
  scene: defineScene({
    entities: {
      client: { label: 'Navegador', kind: 'client', g: [0, 3.5] },
      orders: { label: 'API de pedidos', kind: 'server', g: [3.5, 3.5] },
      payment: { label: 'Pagamento', kind: 'service', g: [3.5, 0] },
      inventory: { label: 'Estoque', kind: 'service', g: [7, 3.5] },
      email: { label: 'E-mail', kind: 'service', g: [3.5, 7] },
    },
    connections: {
      'client-orders': { from: 'client', to: 'orders' },
      'orders-payment': { from: 'orders', to: 'payment' },
      'orders-inventory': { from: 'orders', to: 'inventory' },
      'orders-email': { from: 'orders', to: 'email' },
    },
    steps: [
      {
        id: 'checkout',
        kind: 'context',
        title: 'O botão Comprar fica girando',
        text: 'Uma loja recebe reclamações: depois do clique em Comprar, o spinner gira por 4 segundos. No checkout, o navegador chama a API de pedidos, e ela faz três coisas antes de responder: cobra o cartão, reserva o estoque e manda o e-mail de confirmação, uma depois da outra.',
        visible: ['client', 'orders', 'client-orders'],
        flows: [{ route: ['client', 'orders'] }],
        labels: { client: 'Comprar' },
      },
      {
        id: 'waiting',
        kind: 'technique',
        title: 'Quem chama espera',
        text: 'Numa chamada síncrona, quem chama espera a resposta antes de seguir. O navegador chama a API de pedidos e fica parado: a pessoa vê o spinner, e a conexão fica aberta até a resposta chegar.',
        visible: ['client', 'orders', 'client-orders'],
        flows: [{ route: ['client', 'orders'], roundTrip: true }],
        labels: { client: 'esperando…' },
        callout: {
          kind: 'good-to-know',
          text: 'Uma chamada HTTP é síncrona para quem chama: ela só termina quando a resposta chega ou quando o tempo limite (timeout) estoura.',
        },
      },
      {
        id: 'chain',
        kind: 'technique',
        title: 'Uma cadeia soma latências',
        text: 'Para responder, a API chama três serviços, um depois do outro, e espera cada um. O tempo total é a soma: 300 + 50 + 150 = 500 ms, mais o trabalho da própria API.',
        visible: [...everything],
        flows: [{ route: [...fullChain] }],
        labels: { client: 'esperando…', payment: '300 ms', inventory: '50 ms', email: '150 ms' },
        metrics: [
          { label: 'Pagamento', value: '300 ms' },
          { label: 'Estoque', value: '50 ms' },
          { label: 'E-mail', value: '150 ms' },
          { label: 'Total', value: '≈ 520 ms' },
        ],
      },
      {
        id: 'slowest',
        kind: 'problem',
        short: 'lento',
        title: 'Caso: o e-mail fica lento',
        text: 'Num dia ruim, o serviço de e-mail demora 4 s. O e-mail é o que menos importa para quem compra, mas a compra inteira passa a levar 4,4 s. É o spinner das reclamações.',
        visible: [...everything],
        flows: [{ route: [...fullChain] }],
        labels: {
          client: { text: 'esperando…', tone: 'alert' },
          payment: '300 ms',
          inventory: '50 ms',
          email: { text: '4000 ms', tone: 'alert' },
        },
        metrics: [
          { label: 'Pagamento', value: '300 ms' },
          { label: 'Estoque', value: '50 ms' },
          { label: 'E-mail', value: '4000 ms' },
          { label: 'Total', value: '≈ 4,4 s' },
        ],
        callout: {
          kind: 'key-idea',
          text: 'Numa cadeia síncrona, a dependência mais lenta dita o tempo de todas, mesmo quando é a que menos importa.',
        },
      },
      {
        id: 'failure',
        kind: 'problem',
        title: 'Caso: o e-mail cai',
        text: 'Se o e-mail cai, a API devolve erro, embora o cartão já tenha sido cobrado. Com três dependências a 99,9% cada, a cadeia fica no ar 99,9% × 99,9% × 99,9% ≈ 99,7% do tempo: cerca de 26 horas fora do ar por ano, contra 9 horas de cada serviço.',
        visible: [...everything],
        flows: [{ route: ['client', 'orders', 'payment', 'orders', 'inventory', 'orders', 'email'] }],
        labels: {
          client: { text: 'erro 500', tone: 'alert' },
          payment: { text: 'cobrado', tone: 'alert' },
          inventory: '50 ms',
          email: { text: 'fora do ar', tone: 'alert' },
        },
        metrics: [
          { label: 'Disponibilidade', value: '≈ 99,7%' },
          { label: 'Fora do ar', value: '≈ 26 h/ano' },
        ],
      },
      {
        id: 'off-the-path',
        kind: 'solution',
        short: 'caminho',
        title: 'Síncrono só no que a resposta precisa',
        text: 'Quem compra precisa saber, na hora, se o pagamento passou e se há estoque: essas chamadas ficam síncronas. O e-mail, não: ele pode sair depois. Fora do caminho, ele deixa de atrasar e de derrubar a compra.',
        visible: [...everything],
        positions: { email: [3.5, 10] },
        flows: [{ route: ['client', 'orders', 'payment', 'orders', 'inventory', 'orders', 'client'] }],
        labels: {
          client: { text: 'compra confirmada', tone: 'ok' },
          payment: { text: 'precisa: 300 ms', tone: 'ok' },
          inventory: { text: 'precisa: 50 ms', tone: 'ok' },
          email: 'pode esperar',
        },
        metrics: [{ label: 'Total sem o e-mail', value: '≈ 370 ms' }],
        callout: {
          kind: 'key-idea',
          text: 'Pergunte, para cada chamada: a resposta depende dela? Se não depende, ela pode sair do caminho.',
        },
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'A cadeia cobra a soma',
        text: 'Numa chamada síncrona, quem chama espera. Numa cadeia, as esperas somam, e as falhas também. Fique síncrono só no que a resposta precisa.',
        visible: [...everything],
        positions: { email: [3.5, 10] },
        labels: { payment: '300 ms', inventory: '50 ms', email: 'pode esperar' },
        metrics: [{ label: 'Total sem o e-mail', value: '≈ 370 ms' }],
        blocks: [
          {
            shape: 'checklist',
            points: [
              'Uma cadeia síncrona soma as latências: a dependência mais lenta dita o tempo.',
              'A disponibilidade da cadeia é o produto das partes: 3 × 99,9% ≈ 99,7%.',
              'Uma dependência fora do ar derruba a resposta, mesmo que o resto tenha funcionado.',
              'Fique síncrono só no que a resposta precisa.',
            ],
          },
        ],
        upNext: 'como tirar o e-mail do caminho com uma fila, sem perder o envio.',
      },
    ],
  }),
  quiz: [
    {
      prompt:
        'Uma API chama, em sequência, serviços de 100 ms, 200 ms e 50 ms. Qual é o menor tempo de resposta possível?',
      options: [
        {
          text: '200 ms',
          explanation: 'Esse seria o tempo se as três chamadas rodassem em paralelo. Em sequência, os tempos somam.',
        },
        {
          text: '350 ms',
          explanation: 'Isso. Em sequência, cada chamada espera a anterior: 100 + 200 + 50.',
          correct: true,
        },
        {
          text: '100 ms',
          explanation: 'Esse é só o tempo da primeira chamada. A API ainda espera as outras duas.',
        },
      ],
    },
    {
      prompt: 'Qual chamada do checkout é a melhor candidata para sair do caminho síncrono?',
      options: [
        {
          text: 'A cobrança do cartão.',
          explanation: 'A resposta depende dela: quem compra precisa saber se o pagamento passou.',
        },
        {
          text: 'O envio do e-mail de confirmação.',
          explanation: 'Isso. A resposta não depende do e-mail, e ele pode chegar alguns segundos depois.',
          correct: true,
        },
        {
          text: 'A validação do carrinho.',
          explanation: 'Sem validar, a API pode aceitar um pedido inválido. A resposta depende dela.',
        },
      ],
    },
    {
      prompt: 'Duas dependências têm 99% de disponibilidade cada. Numa cadeia síncrona, a disponibilidade fica em:',
      options: [
        {
          text: '≈ 98%',
          explanation: 'Isso. A cadeia só funciona se as duas funcionam: 0,99 × 0,99 ≈ 0,98.',
          correct: true,
        },
        {
          text: '99%',
          explanation: 'Cada uma falha em momentos diferentes, e qualquer falha derruba a cadeia. A conta multiplica.',
        },
        {
          text: '99,99%',
          explanation:
            'Esse é o caso oposto: duas cópias redundantes, em que basta uma funcionar. Numa cadeia, as duas precisam funcionar.',
        },
      ],
    },
  ],
  resources: ['antipadrao-chatty-io'],
}
