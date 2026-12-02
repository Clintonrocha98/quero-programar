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
  minutos: 9,
  objetivos: [
    { texto: 'Ver como uma cadeia de chamadas soma as latências.', passo: 3 },
    { texto: 'Entender por que a dependência mais lenta dita o tempo de todas.', passo: 4 },
    { texto: 'Calcular a disponibilidade de uma cadeia.', passo: 5 },
    { texto: 'Saber quando síncrono é a escolha certa.', passo: 6 },
  ],
  cena: definirCena({
    entidades: {
      cliente: { rotulo: 'Navegador', tipo: 'cliente', g: [0, 3.5] },
      pedidos: { rotulo: 'API de pedidos', tipo: 'servidor', g: [3.5, 3.5] },
      pagamento: { rotulo: 'Pagamento', tipo: 'servico', g: [3.5, 0] },
      estoque: { rotulo: 'Estoque', tipo: 'servico', g: [7, 3.5] },
      email: { rotulo: 'E-mail', tipo: 'servico', g: [3.5, 7] },
    },
    conexoes: {
      'cliente-pedidos': { de: 'cliente', para: 'pedidos' },
      'pedidos-pagamento': { de: 'pedidos', para: 'pagamento' },
      'pedidos-estoque': { de: 'pedidos', para: 'estoque' },
      'pedidos-email': { de: 'pedidos', para: 'email' },
    },
    passos: [
      {
        id: 'checkout',
        tipo: 'contexto',
        titulo: 'O botão Comprar fica girando',
        texto:
          'Uma loja recebe reclamações: depois do clique em Comprar, o spinner gira por 4 segundos. No checkout, o navegador chama a API de pedidos, e ela faz três coisas antes de responder: cobra o cartão, reserva o estoque e manda o e-mail de confirmação, uma depois da outra.',
        visiveis: ['cliente', 'pedidos', 'cliente-pedidos'],
        fluxos: [{ rota: ['cliente', 'pedidos'] }],
        rotulos: { cliente: 'Comprar' },
      },
      {
        id: 'espera',
        tipo: 'tecnica',
        titulo: 'Quem chama espera',
        texto:
          'Numa chamada síncrona, quem chama espera a resposta antes de seguir. O navegador chama a API de pedidos e fica parado: a pessoa vê o spinner, e a conexão fica aberta até a resposta chegar.',
        visiveis: ['cliente', 'pedidos', 'cliente-pedidos'],
        fluxos: [{ rota: ['cliente', 'pedidos'], idaEVolta: true }],
        rotulos: { cliente: 'esperando…' },
        balao: {
          tipo: 'bom-saber',
          texto:
            'Uma chamada HTTP é síncrona para quem chama: ela só termina quando a resposta chega ou quando o tempo limite (timeout) estoura.',
        },
      },
      {
        id: 'cadeia',
        tipo: 'tecnica',
        titulo: 'Uma cadeia soma latências',
        texto:
          'Para responder, a API chama três serviços, um depois do outro, e espera cada um. O tempo total é a soma: 300 + 50 + 150 = 500 ms, mais o trabalho da própria API.',
        visiveis: [...tudo],
        fluxos: [{ rota: [...cadeiaCompleta] }],
        rotulos: { cliente: 'esperando…', pagamento: '300 ms', estoque: '50 ms', email: '150 ms' },
        metricas: [
          { rotulo: 'Pagamento', valor: '300 ms' },
          { rotulo: 'Estoque', valor: '50 ms' },
          { rotulo: 'E-mail', valor: '150 ms' },
          { rotulo: 'Total', valor: '≈ 520 ms' },
        ],
      },
      {
        id: 'mais-lento',
        tipo: 'problema',
        curto: 'lento',
        titulo: 'Caso: o e-mail fica lento',
        texto:
          'Num dia ruim, o serviço de e-mail demora 4 s. O e-mail é o que menos importa para quem compra, mas a compra inteira passa a levar 4,4 s. É o spinner das reclamações.',
        visiveis: [...tudo],
        fluxos: [{ rota: [...cadeiaCompleta] }],
        rotulos: {
          cliente: { texto: 'esperando…', tom: 'alerta' },
          pagamento: '300 ms',
          estoque: '50 ms',
          email: { texto: '4000 ms', tom: 'alerta' },
        },
        metricas: [
          { rotulo: 'Pagamento', valor: '300 ms' },
          { rotulo: 'Estoque', valor: '50 ms' },
          { rotulo: 'E-mail', valor: '4000 ms' },
          { rotulo: 'Total', valor: '≈ 4,4 s' },
        ],
        balao: {
          tipo: 'ideia-chave',
          texto:
            'Numa cadeia síncrona, a dependência mais lenta dita o tempo de todas, mesmo quando é a que menos importa.',
        },
      },
      {
        id: 'falha',
        tipo: 'problema',
        titulo: 'Caso: o e-mail cai',
        texto:
          'Se o e-mail cai, a API devolve erro, embora o cartão já tenha sido cobrado. Com três dependências a 99,9% cada, a cadeia fica no ar 99,9% × 99,9% × 99,9% ≈ 99,7% do tempo: cerca de 26 horas fora do ar por ano, contra 9 horas de cada serviço.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['cliente', 'pedidos', 'pagamento', 'pedidos', 'estoque', 'pedidos', 'email'] }],
        rotulos: {
          cliente: { texto: 'erro 500', tom: 'alerta' },
          pagamento: { texto: 'cobrado', tom: 'alerta' },
          estoque: '50 ms',
          email: { texto: 'fora do ar', tom: 'alerta' },
        },
        metricas: [
          { rotulo: 'Disponibilidade', valor: '≈ 99,7%' },
          { rotulo: 'Fora do ar', valor: '≈ 26 h/ano' },
        ],
      },
      {
        id: 'fora-do-caminho',
        tipo: 'solucao',
        curto: 'caminho',
        titulo: 'Síncrono só no que a resposta precisa',
        texto:
          'Quem compra precisa saber, na hora, se o pagamento passou e se há estoque: essas chamadas ficam síncronas. O e-mail, não: ele pode sair depois. Fora do caminho, ele deixa de atrasar e de derrubar a compra.',
        visiveis: [...tudo],
        posicoes: { email: [3.5, 10] },
        fluxos: [{ rota: ['cliente', 'pedidos', 'pagamento', 'pedidos', 'estoque', 'pedidos', 'cliente'] }],
        rotulos: {
          cliente: { texto: 'compra confirmada', tom: 'ok' },
          pagamento: { texto: 'precisa: 300 ms', tom: 'ok' },
          estoque: { texto: 'precisa: 50 ms', tom: 'ok' },
          email: 'pode esperar',
        },
        metricas: [{ rotulo: 'Total sem o e-mail', valor: '≈ 370 ms' }],
        balao: {
          tipo: 'ideia-chave',
          texto: 'Pergunte, para cada chamada: a resposta depende dela? Se não depende, ela pode sair do caminho.',
        },
      },
      {
        id: 'resumo',
        tipo: 'resumo',
        titulo: 'A cadeia cobra a soma',
        texto:
          'Numa chamada síncrona, quem chama espera. Numa cadeia, as esperas somam, e as falhas também. Fique síncrono só no que a resposta precisa.',
        visiveis: [...tudo],
        posicoes: { email: [3.5, 10] },
        rotulos: { pagamento: '300 ms', estoque: '50 ms', email: 'pode esperar' },
        metricas: [{ rotulo: 'Total sem o e-mail', valor: '≈ 370 ms' }],
        blocos: [
          {
            forma: 'checklist',
            pontos: [
              'Uma cadeia síncrona soma as latências: a dependência mais lenta dita o tempo.',
              'A disponibilidade da cadeia é o produto das partes: 3 × 99,9% ≈ 99,7%.',
              'Uma dependência fora do ar derruba a resposta, mesmo que o resto tenha funcionado.',
              'Fique síncrono só no que a resposta precisa.',
            ],
          },
        ],
        aSeguir: 'como tirar o e-mail do caminho com uma fila, sem perder o envio.',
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
