import { definirCena } from '@/features/system-design/lib/system-design-cena'
import type { DadosTopico, ExemploCodigo } from '@/features/system-design/types/system-design'

export const exemploSincrono: ExemploCodigo = {
  pseudocodigo: `funcao finalizar_compra(pedido):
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

const tudo = [
  'cliente',
  'pedidos',
  'pagamento',
  'estoque',
  'email',
  'cliente-pedidos',
  'pedidos-pagamento',
  'pedidos-estoque',
  'pedidos-email',
] as const

const cadeiaCompleta = [
  'cliente',
  'pedidos',
  'pagamento',
  'pedidos',
  'estoque',
  'pedidos',
  'email',
  'pedidos',
  'cliente',
] as const

export const dadosSincrono: DadosTopico = {
  minutos: 8,
  objetivos: [
    { texto: 'Ver como uma cadeia de chamadas soma as latências.', passo: 2 },
    { texto: 'Entender por que a dependência mais lenta dita o tempo de todas.', passo: 3 },
    { texto: 'Calcular a disponibilidade de uma cadeia.', passo: 4 },
    { texto: 'Saber quando síncrono é a escolha certa.', passo: 5 },
  ],
  cena: definirCena({
    entidades: {
      cliente: { rotulo: 'Navegador', tipo: 'cliente', x: 60, y: 160 },
      pedidos: { rotulo: 'API de pedidos', tipo: 'servidor', x: 210, y: 160 },
      pagamento: { rotulo: 'Pagamento', tipo: 'servico', x: 400, y: 50 },
      estoque: { rotulo: 'Estoque', tipo: 'servico', x: 400, y: 160 },
      email: { rotulo: 'E-mail', tipo: 'servico', x: 400, y: 250 },
    },
    conexoes: {
      'cliente-pedidos': { de: 'cliente', para: 'pedidos' },
      'pedidos-pagamento': { de: 'pedidos', para: 'pagamento' },
      'pedidos-estoque': { de: 'pedidos', para: 'estoque' },
      'pedidos-email': { de: 'pedidos', para: 'email' },
    },
    passos: [
      {
        id: 'espera',
        titulo: 'Quem chama espera',
        texto:
          'Numa chamada síncrona, quem chama espera a resposta antes de seguir. O navegador chama a API de pedidos e fica parado: a pessoa vê um spinner, e a conexão fica aberta até a resposta chegar.',
        visiveis: ['cliente', 'pedidos', 'cliente-pedidos'],
        fluxos: [{ rota: ['cliente', 'pedidos'], idaEVolta: true }],
        rotulos: { cliente: 'esperando…' },
      },
      {
        id: 'cadeia',
        titulo: 'Uma cadeia soma latências',
        texto:
          'Para responder, a API chama três serviços, um depois do outro, e espera cada um. O tempo total é a soma: 300 + 50 + 150 = 500 ms, mais o trabalho da própria API.',
        visiveis: [...tudo],
        fluxos: [{ rota: [...cadeiaCompleta] }],
        rotulos: { pagamento: '300 ms', estoque: '50 ms', email: '150 ms' },
        metricas: [
          { rotulo: 'Pagamento', valor: '300 ms' },
          { rotulo: 'Estoque', valor: '50 ms' },
          { rotulo: 'E-mail', valor: '150 ms' },
          { rotulo: 'Total', valor: '≈ 520 ms' },
        ],
      },
      {
        id: 'mais-lento',
        titulo: 'O mais lento manda',
        texto:
          'Num dia ruim, o serviço de e-mail demora 4 s. O e-mail é o que menos importa para quem compra, mas a compra inteira passa a levar 4,4 s. Numa cadeia síncrona, a dependência mais lenta dita o tempo de todas.',
        visiveis: [...tudo],
        fluxos: [{ rota: [...cadeiaCompleta] }],
        rotulos: { pagamento: '300 ms', estoque: '50 ms', email: '4 s' },
        metricas: [
          { rotulo: 'Pagamento', valor: '300 ms' },
          { rotulo: 'Estoque', valor: '50 ms' },
          { rotulo: 'E-mail', valor: '4.000 ms' },
          { rotulo: 'Total', valor: '≈ 4,4 s' },
        ],
      },
      {
        id: 'falha',
        titulo: 'Uma falha derruba tudo',
        texto:
          'Se o e-mail cai, a API devolve erro, embora o cartão já tenha sido cobrado. Com três dependências a 99,9% cada, a cadeia fica no ar 99,9% × 99,9% × 99,9% ≈ 99,7% do tempo: cerca de 26 horas fora do ar por ano, contra 9 horas de cada serviço.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['cliente', 'pedidos', 'pagamento', 'pedidos', 'estoque', 'pedidos', 'email'] }],
        rotulos: { pagamento: 'cobrado', email: 'fora do ar', cliente: 'erro 500' },
        metricas: [
          { rotulo: 'Disponibilidade', valor: '≈ 99,7%' },
          { rotulo: 'Fora do ar', valor: '≈ 26 h/ano' },
        ],
      },
      {
        id: 'quando-usar',
        titulo: 'Quando síncrono é certo',
        texto:
          'Quem compra precisa saber, na hora, se o pagamento passou: essa chamada fica síncrona. O e-mail, não: ele pode sair depois. Pergunte, para cada chamada: a resposta depende dela? Se não depende, ela pode sair do caminho.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['cliente', 'pedidos', 'pagamento', 'pedidos', 'estoque', 'pedidos', 'cliente'] }],
        rotulos: { pagamento: 'precisa da resposta', estoque: 'precisa da resposta', email: 'pode esperar' },
        metricas: [{ rotulo: 'Total sem o e-mail', valor: '≈ 370 ms' }],
      },
    ],
  }),
  questionario: [
    {
      enunciado:
        'Uma API chama, em sequência, serviços de 100 ms, 200 ms e 50 ms. Qual é o menor tempo de resposta possível?',
      alternativas: [
        {
          texto: '200 ms',
          explicacao: 'Esse seria o tempo se as três chamadas rodassem em paralelo. Em sequência, os tempos somam.',
        },
        {
          texto: '350 ms',
          explicacao: 'Isso. Em sequência, cada chamada espera a anterior: 100 + 200 + 50.',
          correta: true,
        },
        {
          texto: '100 ms',
          explicacao: 'Esse é só o tempo da primeira chamada. A API ainda espera as outras duas.',
        },
      ],
    },
    {
      enunciado: 'Qual chamada do checkout é a melhor candidata para sair do caminho síncrono?',
      alternativas: [
        {
          texto: 'A cobrança do cartão.',
          explicacao: 'A resposta depende dela: quem compra precisa saber se o pagamento passou.',
        },
        {
          texto: 'O envio do e-mail de confirmação.',
          explicacao: 'Isso. A resposta não depende do e-mail, e ele pode chegar alguns segundos depois.',
          correta: true,
        },
        {
          texto: 'A validação do carrinho.',
          explicacao: 'Sem validar, a API pode aceitar um pedido inválido. A resposta depende dela.',
        },
      ],
    },
    {
      enunciado: 'Duas dependências têm 99% de disponibilidade cada. Numa cadeia síncrona, a disponibilidade fica em:',
      alternativas: [
        {
          texto: '≈ 98%',
          explicacao: 'Isso. A cadeia só funciona se as duas funcionam: 0,99 × 0,99 ≈ 0,98.',
          correta: true,
        },
        {
          texto: '99%',
          explicacao: 'Cada uma falha em momentos diferentes, e qualquer falha derruba a cadeia. A conta multiplica.',
        },
        {
          texto: '99,99%',
          explicacao:
            'Esse é o caso oposto: duas cópias redundantes, em que basta uma funcionar. Numa cadeia, as duas precisam funcionar.',
        },
      ],
    },
  ],
  recursos: ['antipadrao-chatty-io'],
}
