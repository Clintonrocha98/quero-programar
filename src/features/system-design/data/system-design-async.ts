import { defineScene } from '@/features/system-design/lib/system-design-scene'
import type { TopicData, CodeExample } from '@/features/system-design/types/system-design'

export const asyncExample: CodeExample = {
  pseudocode: `# API: responde sem esperar o e-mail
ao receber POST /pedidos:
    pedido = cobrar_e_criar_pedido(dados)      # síncrono: a resposta precisa disso
    fila.publicar("enviar-email", pedido.id)   # poucos milissegundos
    responder 201 com pedido

# Worker: roda em outro processo
para sempre:
    mensagem = fila.buscar("enviar-email")
    tentar:
        enviar_email(mensagem.pedido_id)
        fila.confirmar(mensagem)               # só agora a mensagem sai da fila
    se falhar:
        fila.devolver(mensagem)                # volta para uma nova tentativa`,
  typescript: `// API: a rota do checkout
app.post('/pedidos', async (req, res) => {
  const pedido = await cobrarECriarPedido(req.body)
  await fila.publicar('enviar-email', { pedidoId: pedido.id })

  res.status(201).json(pedido)
})

// Worker: outro processo consome a fila
fila.consumir('enviar-email', async ({ pedidoId }) => {
  const pedido = await buscarPedido(pedidoId)
  await enviarEmailDeConfirmacao(pedido) // se lançar erro, a mensagem volta para a fila
})`,
  php: `// Controller (Laravel): responde sem esperar o e-mail
public function store(CriarPedidoRequest $request): JsonResponse
{
    $pedido = $this->criarPedido->handle($request->validated());

    EnviarEmailDeConfirmacao::dispatch($pedido->id);

    return response()->json($pedido, 201);
}

// Job: o worker (php artisan queue:work) executa depois
final class EnviarEmailDeConfirmacao implements ShouldQueue
{
    use Queueable;

    public int $tries = 5;

    public function __construct(public int $pedidoId) {}

    public function handle(): void
    {
        $pedido = Pedido::findOrFail($this->pedidoId);

        Mail::to($pedido->email_cliente)->send(new PedidoConfirmado($pedido));
    }
}`,
  python: `import queue
import threading

fila: queue.Queue[int] = queue.Queue()

def criar_pedido(dados) -> dict:
    pedido = cobrar_e_criar_pedido(dados)  # síncrono: a resposta precisa disso
    fila.put(pedido["id"])                 # o e-mail fica para depois
    return pedido

def worker() -> None:
    while True:
        pedido_id = fila.get()
        try:
            enviar_email_de_confirmacao(pedido_id)
        except Exception:
            fila.put(pedido_id)            # devolve para uma nova tentativa
        finally:
            fila.task_done()

threading.Thread(target=worker, daemon=True).start()`,
}

const everything = [
  'client',
  'api',
  'payment',
  'queue',
  'worker',
  'email',
  'client-api',
  'api-payment',
  'api-queue',
  'queue-worker',
  'worker-email',
] as const

export const asyncData: TopicData = {
  minutes: 13,
  goals: [
    { text: 'Separar o que a resposta precisa do que pode esperar.', step: 2 },
    { text: 'Ver como uma fila separa quem pede de quem faz o trabalho.', step: 3 },
    { text: 'Entender o que acontece quando o worker falha.', step: 6 },
    { text: 'Conhecer o custo: consistência eventual e acompanhamento do status.', step: 10 },
  ],
  scene: defineScene({
    entities: {
      client: { label: 'Navegador', kind: 'client', g: [0, 4] },
      api: { label: 'API', kind: 'server', g: [4, 4] },
      payment: { label: 'Pagamento', kind: 'service', g: [4, 0.5] },
      queue: { label: 'Fila', kind: 'queue', g: [9, 4] },
      worker: { label: 'Worker', kind: 'worker', g: [9, 0.5] },
      email: { label: 'E-mail', kind: 'service', g: [13, 0.5] },
    },
    connections: {
      'client-api': { from: 'client', to: 'api' },
      'api-payment': { from: 'api', to: 'payment' },
      'api-queue': { from: 'api', to: 'queue' },
      'queue-worker': { from: 'queue', to: 'worker' },
      'worker-email': { from: 'worker', to: 'email' },
    },
    steps: [
      {
        id: 'stuck-checkout',
        kind: 'context',
        short: 'checkout',
        title: 'O checkout preso ao e-mail',
        text: 'No checkout do tópico anterior, a compra esperava o e-mail. Com o e-mail lento, a compra ficava lenta; com o e-mail fora do ar, a compra falhava. Mas quem compra não precisa do e-mail para saber que deu certo. Assíncrono quer dizer responder "recebido" agora e fazer o trabalho depois.',
        visible: ['client', 'api', 'client-api'],
        flows: [{ route: ['client', 'api'] }],
        labels: { client: 'esperando 4,4 s' },
        metrics: [{ label: 'Resposta', value: '≈ 4,4 s' }],
      },
      {
        id: 'split',
        kind: 'technique',
        title: 'O que a resposta precisa?',
        text: 'Para responder "compra confirmada", a API precisa do pagamento aprovado. Do e-mail, não. Esse é o corte: o que a resposta precisa fica síncrono, e o resto pode sair do caminho.',
        visible: ['client', 'api', 'payment', 'client-api', 'api-payment'],
        flows: [{ route: ['client', 'api', 'payment', 'api', 'client'] }],
        labels: { payment: 'precisa: 300 ms' },
        metrics: [{ label: 'Resposta', value: '320 ms' }],
      },
      {
        id: 'publish',
        kind: 'technique',
        title: 'Deixar um recado na fila',
        text: 'Em vez de chamar o serviço de e-mail, a API grava uma mensagem numa fila: "pedido 42 confirmado, enviar e-mail". Uma fila (queue) guarda mensagens em ordem até alguém buscar. Gravar nela leva poucos milissegundos.',
        visible: ['client', 'api', 'payment', 'queue', 'client-api', 'api-payment', 'api-queue'],
        flows: [{ route: ['api', 'queue'] }],
        labels: { payment: 'precisa: 300 ms', 'api-queue': 'publicar 5 ms', queue: '1 mensagem' },
        metrics: [
          { label: 'Pagamento', value: '300 ms' },
          { label: 'Publicar', value: '5 ms' },
        ],
        callout: {
          kind: 'good-to-know',
          text: 'RabbitMQ, Amazon SQS e Redis são filas comuns. O Kafka guarda as mensagens num log, que vários consumidores podem ler cada um no seu ritmo.',
        },
      },
      {
        id: 'respond',
        kind: 'technique',
        title: 'Responder na hora',
        text: 'A API responde sem esperar o e-mail. A compra levou 325 ms, mesmo que o serviço de e-mail esteja lento ou fora do ar.',
        visible: ['client', 'api', 'payment', 'queue', 'client-api', 'api-payment', 'api-queue'],
        flows: [{ route: ['api', 'client'], response: true }],
        labels: {
          client: 'compra confirmada',
          payment: 'precisa: 300 ms',
          'api-queue': 'publicar 5 ms',
          queue: '1 mensagem',
        },
        metrics: [{ label: 'Resposta', value: '325 ms' }],
      },
      {
        id: 'worker',
        kind: 'technique',
        title: 'Um worker faz o trabalho',
        text: 'Um worker (processo que roda em segundo plano) busca a mensagem na fila e chama o serviço de e-mail. Se o e-mail demora 4 s, quem espera é o worker, não a pessoa que comprou.',
        visible: [...everything],
        flows: [{ route: ['queue', 'worker', 'email'] }],
        labels: {
          client: 'compra confirmada',
          payment: 'precisa: 300 ms',
          'api-queue': 'publicar 5 ms',
          queue: '0 mensagens',
          email: '4 s',
        },
        metrics: [
          { label: 'Resposta', value: '325 ms' },
          { label: 'E-mail enviado', value: '≈ 4 s depois' },
        ],
        callout: {
          kind: 'key-idea',
          text: 'O tempo do e-mail não sumiu: ele saiu do caminho da resposta.',
        },
      },
      {
        id: 'email-down',
        kind: 'problem',
        short: 'falha',
        title: 'Caso: o e-mail cai',
        text: 'O serviço de e-mail cai, e o worker não consegue enviar. Se o worker apagasse a mensagem da fila assim que a busca, o e-mail do pedido 42 se perderia para sempre.',
        visible: [...everything],
        flows: [{ route: ['queue', 'worker', 'email'] }],
        labels: {
          client: 'compra confirmada',
          payment: 'precisa: 300 ms',
          'api-queue': 'publicar 5 ms',
          queue: '0 mensagens',
          worker: { text: 'falhou', tone: 'alert' },
          email: { text: 'fora do ar', tone: 'alert' },
        },
        metrics: [
          { label: 'Compras afetadas', value: '0' },
          { label: 'E-mails perdidos', value: '1' },
        ],
      },
      {
        id: 'retry',
        kind: 'solution',
        title: 'Confirmar só depois de enviar',
        text: 'O worker só confirma a mensagem (ack) depois de enviar o e-mail. Sem a confirmação, a mensagem volta para a fila para uma nova tentativa (retry). Nenhum pedido se perde, e o checkout seguiu funcionando.',
        visible: [...everything],
        flows: [{ route: ['queue', 'worker', 'email'] }, { route: ['worker', 'queue'] }],
        labels: {
          client: 'compra confirmada',
          payment: 'precisa: 300 ms',
          'api-queue': 'publicar 5 ms',
          queue: { text: '1 mensagem (retry)', tone: 'ok' },
          email: { text: 'fora do ar', tone: 'alert' },
        },
        metrics: [
          { label: 'Compras afetadas', value: '0' },
          { label: 'E-mails perdidos', value: '0' },
        ],
        callout: {
          kind: 'good-to-know',
          text: 'Uma mensagem que falha muitas vezes vai para uma fila separada, a dead-letter queue (DLQ), para alguém investigar sem travar as outras.',
        },
      },
      {
        id: 'duplicate',
        kind: 'problem',
        title: 'Caso: o e-mail chega duas vezes',
        text: 'O e-mail volta ao ar. O worker envia o e-mail do pedido 42, mas cai antes de confirmar a mensagem. Sem a confirmação, ela volta para a fila, outro worker a pega, e a pessoa recebe o mesmo e-mail duas vezes.',
        visible: [...everything],
        flows: [{ route: ['queue', 'worker', 'email'] }, { route: ['worker', 'queue'] }],
        labels: {
          client: 'compra confirmada',
          payment: 'precisa: 300 ms',
          'api-queue': 'publicar 5 ms',
          queue: '1 mensagem (retry)',
          worker: { text: 'caiu antes do ack', tone: 'alert' },
          email: { text: 'enviados: 2', tone: 'alert' },
        },
        metrics: [{ label: 'E-mails do pedido 42', value: '2' }],
      },
      {
        id: 'idempotency',
        kind: 'solution',
        short: 'idempotência',
        title: 'Processar duas vezes dá o mesmo resultado',
        text: 'Antes de enviar, o worker confere se o pedido 42 já tem e-mail registrado. Se tem, ele só confirma a mensagem e segue. Uma operação que dá o mesmo resultado quando roda uma ou várias vezes é idempotente.',
        visible: [...everything],
        flows: [{ route: ['queue', 'worker'] }],
        labels: {
          client: 'compra confirmada',
          payment: 'precisa: 300 ms',
          'api-queue': 'publicar 5 ms',
          queue: '0 mensagens',
          worker: { text: 'já enviado: pula', tone: 'ok' },
          email: { text: 'enviados: 1', tone: 'ok' },
        },
        metrics: [{ label: 'E-mails do pedido 42', value: '1' }],
        callout: {
          kind: 'key-idea',
          text: 'Quase toda fila entrega cada mensagem pelo menos uma vez (at-least-once), nunca "exatamente uma vez". Por isso, quem consome a mensagem precisa ser idempotente.',
        },
      },
      {
        id: 'cost',
        kind: 'problem',
        title: 'Caso: "cadê meu e-mail?"',
        text: 'A pessoa leu "compra confirmada", mas o e-mail ainda não chegou, e ela abre um chamado no suporte. Por alguns segundos, as partes do sistema discordam: o pedido está confirmado e o e-mail, pendente. Isso é consistência eventual.',
        visible: [...everything],
        flows: [{ route: ['queue', 'worker', 'email'] }],
        labels: {
          client: { text: 'cadê meu e-mail?', tone: 'alert' },
          payment: 'precisa: 300 ms',
          'api-queue': 'publicar 5 ms',
          queue: '1 mensagem',
          email: { text: 'pendente', tone: 'alert' },
        },
        metrics: [
          { label: 'Pedido', value: 'confirmado' },
          { label: 'E-mail', value: 'pendente' },
        ],
      },
      {
        id: 'status',
        kind: 'solution',
        title: 'Mostrar o status',
        text: 'A API devolve o id do pedido junto com "compra confirmada", e a página consulta GET /pedidos/42 para mostrar o andamento: "e-mail a caminho". A pessoa sabe o que esperar, sem abrir chamado.',
        visible: [...everything],
        flows: [{ route: ['client', 'api'], roundTrip: true }],
        labels: {
          client: { text: 'e-mail a caminho', tone: 'ok' },
          api: { text: 'GET /pedidos/42', tone: 'ok' },
          payment: 'precisa: 300 ms',
          'api-queue': 'publicar 5 ms',
          queue: '1 mensagem',
          email: 'pendente',
        },
        metrics: [
          { label: 'Pedido', value: 'confirmado' },
          { label: 'E-mail', value: 'a caminho' },
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Responder agora, trabalhar depois',
        text: 'A fila tira do caminho da resposta o trabalho que pode esperar. Em troca, você cuida de novas tentativas, de mensagens duplicadas e de um sistema que, por alguns segundos, discorda de si mesmo.',
        visible: [...everything],
        labels: {
          client: 'compra confirmada',
          payment: 'precisa: 300 ms',
          'api-queue': 'publicar 5 ms',
          queue: '0 mensagens',
          email: '4 s',
        },
        metrics: [{ label: 'Resposta', value: '325 ms' }],
        blocks: [
          {
            shape: 'comparison',
            columns: ['Síncrono', 'Assíncrono'],
            rows: [
              { label: 'A resposta', values: ['espera todo o trabalho', 'sai na hora, com "recebido"'] },
              { label: 'Dependência lenta', values: ['deixa a resposta lenta', 'atrasa só o trabalho'] },
              { label: 'Dependência fora do ar', values: ['derruba a resposta', 'a mensagem espera na fila'] },
              { label: 'O custo', values: ['nenhum extra', 'retry, duplicados e consistência eventual'] },
            ],
          },
        ],
      },
    ],
  }),
  quiz: [
    {
      prompt: 'Qual parte do checkout deve continuar síncrona?',
      options: [
        {
          text: 'A aprovação do pagamento.',
          explanation: 'Isso. A resposta "compra confirmada" depende dela.',
          correct: true,
        },
        {
          text: 'O envio do e-mail de confirmação.',
          explanation: 'A resposta não depende do e-mail. Ele pode sair alguns segundos depois, por um worker.',
        },
        {
          text: 'A atualização das recomendações de produtos.',
          explanation: 'Ninguém espera as recomendações para concluir a compra. É trabalho para depois.',
        },
      ],
    },
    {
      prompt: 'O worker cai no meio do envio. O que evita perder o e-mail?',
      options: [
        {
          text: 'A API tenta enviar de novo.',
          explanation: 'A API já respondeu e esqueceu o pedido. Quem guarda o trabalho pendente é a fila.',
        },
        {
          text: 'A mensagem só sai da fila depois que o worker confirma.',
          explanation: 'Isso. Sem a confirmação, a mensagem volta para a fila e outro worker tenta de novo.',
          correct: true,
        },
        {
          text: 'A pessoa recarrega a página.',
          explanation: 'Recarregar a página não refaz o envio, e ninguém deveria precisar fazer isso.',
        },
      ],
    },
    {
      prompt:
        'A API responde "confirmado", e o e-mail chega 5 s depois. Como se chama esse intervalo em que as partes discordam?',
      options: [
        {
          text: 'Latência de cauda.',
          explanation: 'Latência de cauda é o tempo das chamadas mais lentas (p99). Aqui, a resposta foi rápida.',
        },
        {
          text: 'Condição de corrida.',
          explanation:
            'Condição de corrida é quando dois processos disputam o mesmo dado e o resultado depende da ordem.',
        },
        {
          text: 'Consistência eventual.',
          explanation: 'Isso. As partes ficam diferentes por um tempo, mas chegam ao mesmo estado no fim.',
          correct: true,
        },
      ],
    },
  ],
  resources: ['padrao-de-request-reply-assincrono', 'padrao-de-nivelamento-de-carga-baseado-em-fila'],
}
