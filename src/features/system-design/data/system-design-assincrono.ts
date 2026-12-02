import { definirCena } from '@/features/system-design/lib/system-design-cena'
import type { DadosTopico, ExemploCodigo } from '@/features/system-design/types/system-design'

export const exemploAssincrono: ExemploCodigo = {
  pseudocodigo: `# API: responde sem esperar o e-mail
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

const tudo = [
  'cliente',
  'api',
  'pagamento',
  'fila',
  'worker',
  'email',
  'cliente-api',
  'api-pagamento',
  'api-fila',
  'fila-worker',
  'worker-email',
] as const

export const dadosAssincrono: DadosTopico = {
  minutos: 13,
  objetivos: [
    { texto: 'Separar o que a resposta precisa do que pode esperar.', passo: 2 },
    { texto: 'Ver como uma fila separa quem pede de quem faz o trabalho.', passo: 3 },
    { texto: 'Entender o que acontece quando o worker falha.', passo: 6 },
    { texto: 'Conhecer o custo: consistência eventual e acompanhamento do status.', passo: 10 },
  ],
  cena: definirCena({
    entidades: {
      cliente: { rotulo: 'Navegador', tipo: 'cliente', g: [0, 4] },
      api: { rotulo: 'API', tipo: 'servidor', g: [4, 4] },
      pagamento: { rotulo: 'Pagamento', tipo: 'servico', g: [4, 0.5] },
      fila: { rotulo: 'Fila', tipo: 'fila', g: [9, 4] },
      worker: { rotulo: 'Worker', tipo: 'worker', g: [9, 0.5] },
      email: { rotulo: 'E-mail', tipo: 'servico', g: [13, 0.5] },
    },
    conexoes: {
      'cliente-api': { de: 'cliente', para: 'api' },
      'api-pagamento': { de: 'api', para: 'pagamento' },
      'api-fila': { de: 'api', para: 'fila' },
      'fila-worker': { de: 'fila', para: 'worker' },
      'worker-email': { de: 'worker', para: 'email' },
    },
    passos: [
      {
        id: 'checkout-preso',
        tipo: 'contexto',
        curto: 'checkout',
        titulo: 'O checkout preso ao e-mail',
        texto:
          'No checkout do tópico anterior, a compra esperava o e-mail. Com o e-mail lento, a compra ficava lenta; com o e-mail fora do ar, a compra falhava. Mas quem compra não precisa do e-mail para saber que deu certo. Assíncrono quer dizer responder "recebido" agora e fazer o trabalho depois.',
        visiveis: ['cliente', 'api', 'cliente-api'],
        fluxos: [{ rota: ['cliente', 'api'] }],
        rotulos: { cliente: 'esperando 4,4 s' },
        metricas: [{ rotulo: 'Resposta', valor: '≈ 4,4 s' }],
      },
      {
        id: 'separar',
        tipo: 'tecnica',
        titulo: 'O que a resposta precisa?',
        texto:
          'Para responder "compra confirmada", a API precisa do pagamento aprovado. Do e-mail, não. Esse é o corte: o que a resposta precisa fica síncrono, e o resto pode sair do caminho.',
        visiveis: ['cliente', 'api', 'pagamento', 'cliente-api', 'api-pagamento'],
        fluxos: [{ rota: ['cliente', 'api', 'pagamento', 'api', 'cliente'] }],
        rotulos: { pagamento: 'precisa: 300 ms' },
        metricas: [{ rotulo: 'Resposta', valor: '320 ms' }],
      },
      {
        id: 'publicar',
        tipo: 'tecnica',
        titulo: 'Deixar um recado na fila',
        texto:
          'Em vez de chamar o serviço de e-mail, a API grava uma mensagem numa fila: "pedido 42 confirmado, enviar e-mail". Uma fila (queue) guarda mensagens em ordem até alguém buscar. Gravar nela leva poucos milissegundos.',
        visiveis: ['cliente', 'api', 'pagamento', 'fila', 'cliente-api', 'api-pagamento', 'api-fila'],
        fluxos: [{ rota: ['api', 'fila'] }],
        rotulos: { pagamento: 'precisa: 300 ms', 'api-fila': 'publicar 5 ms', fila: '1 mensagem' },
        metricas: [
          { rotulo: 'Pagamento', valor: '300 ms' },
          { rotulo: 'Publicar', valor: '5 ms' },
        ],
        balao: {
          tipo: 'bom-saber',
          texto:
            'RabbitMQ, Amazon SQS e Redis são filas comuns. O Kafka guarda as mensagens num log, que vários consumidores podem ler cada um no seu ritmo.',
        },
      },
      {
        id: 'responder',
        tipo: 'tecnica',
        titulo: 'Responder na hora',
        texto:
          'A API responde sem esperar o e-mail. A compra levou 325 ms, mesmo que o serviço de e-mail esteja lento ou fora do ar.',
        visiveis: ['cliente', 'api', 'pagamento', 'fila', 'cliente-api', 'api-pagamento', 'api-fila'],
        fluxos: [{ rota: ['api', 'cliente'], resposta: true }],
        rotulos: {
          cliente: 'compra confirmada',
          pagamento: 'precisa: 300 ms',
          'api-fila': 'publicar 5 ms',
          fila: '1 mensagem',
        },
        metricas: [{ rotulo: 'Resposta', valor: '325 ms' }],
      },
      {
        id: 'worker',
        tipo: 'tecnica',
        titulo: 'Um worker faz o trabalho',
        texto:
          'Um worker (processo que roda em segundo plano) busca a mensagem na fila e chama o serviço de e-mail. Se o e-mail demora 4 s, quem espera é o worker, não a pessoa que comprou.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['fila', 'worker', 'email'] }],
        rotulos: {
          cliente: 'compra confirmada',
          pagamento: 'precisa: 300 ms',
          'api-fila': 'publicar 5 ms',
          fila: '0 mensagens',
          email: '4 s',
        },
        metricas: [
          { rotulo: 'Resposta', valor: '325 ms' },
          { rotulo: 'E-mail enviado', valor: '≈ 4 s depois' },
        ],
        balao: {
          tipo: 'ideia-chave',
          texto: 'O tempo do e-mail não sumiu: ele saiu do caminho da resposta.',
        },
      },
      {
        id: 'email-cai',
        tipo: 'problema',
        curto: 'falha',
        titulo: 'Caso: o e-mail cai',
        texto:
          'O serviço de e-mail cai, e o worker não consegue enviar. Se o worker apagasse a mensagem da fila assim que a busca, o e-mail do pedido 42 se perderia para sempre.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['fila', 'worker', 'email'] }],
        rotulos: {
          cliente: 'compra confirmada',
          pagamento: 'precisa: 300 ms',
          'api-fila': 'publicar 5 ms',
          fila: '0 mensagens',
          worker: { texto: 'falhou', tom: 'alerta' },
          email: { texto: 'fora do ar', tom: 'alerta' },
        },
        metricas: [
          { rotulo: 'Compras afetadas', valor: '0' },
          { rotulo: 'E-mails perdidos', valor: '1' },
        ],
      },
      {
        id: 'retry',
        tipo: 'solucao',
        titulo: 'Confirmar só depois de enviar',
        texto:
          'O worker só confirma a mensagem (ack) depois de enviar o e-mail. Sem a confirmação, a mensagem volta para a fila para uma nova tentativa (retry). Nenhum pedido se perde, e o checkout seguiu funcionando.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['fila', 'worker', 'email'] }, { rota: ['worker', 'fila'] }],
        rotulos: {
          cliente: 'compra confirmada',
          pagamento: 'precisa: 300 ms',
          'api-fila': 'publicar 5 ms',
          fila: { texto: '1 mensagem (retry)', tom: 'ok' },
          email: { texto: 'fora do ar', tom: 'alerta' },
        },
        metricas: [
          { rotulo: 'Compras afetadas', valor: '0' },
          { rotulo: 'E-mails perdidos', valor: '0' },
        ],
        balao: {
          tipo: 'bom-saber',
          texto:
            'Uma mensagem que falha muitas vezes vai para uma fila separada, a dead-letter queue (DLQ), para alguém investigar sem travar as outras.',
        },
      },
      {
        id: 'duplicado',
        tipo: 'problema',
        titulo: 'Caso: o e-mail chega duas vezes',
        texto:
          'O e-mail volta ao ar. O worker envia o e-mail do pedido 42, mas cai antes de confirmar a mensagem. Sem a confirmação, ela volta para a fila, outro worker a pega, e a pessoa recebe o mesmo e-mail duas vezes.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['fila', 'worker', 'email'] }, { rota: ['worker', 'fila'] }],
        rotulos: {
          cliente: 'compra confirmada',
          pagamento: 'precisa: 300 ms',
          'api-fila': 'publicar 5 ms',
          fila: '1 mensagem (retry)',
          worker: { texto: 'caiu antes do ack', tom: 'alerta' },
          email: { texto: 'enviados: 2', tom: 'alerta' },
        },
        metricas: [{ rotulo: 'E-mails do pedido 42', valor: '2' }],
      },
      {
        id: 'idempotencia',
        tipo: 'solucao',
        curto: 'idempotência',
        titulo: 'Processar duas vezes dá o mesmo resultado',
        texto:
          'Antes de enviar, o worker confere se o pedido 42 já tem e-mail registrado. Se tem, ele só confirma a mensagem e segue. Uma operação que dá o mesmo resultado quando roda uma ou várias vezes é idempotente.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['fila', 'worker'] }],
        rotulos: {
          cliente: 'compra confirmada',
          pagamento: 'precisa: 300 ms',
          'api-fila': 'publicar 5 ms',
          fila: '0 mensagens',
          worker: { texto: 'já enviado: pula', tom: 'ok' },
          email: { texto: 'enviados: 1', tom: 'ok' },
        },
        metricas: [{ rotulo: 'E-mails do pedido 42', valor: '1' }],
        balao: {
          tipo: 'ideia-chave',
          texto:
            'Quase toda fila entrega cada mensagem pelo menos uma vez (at-least-once), nunca "exatamente uma vez". Por isso, quem consome a mensagem precisa ser idempotente.',
        },
      },
      {
        id: 'custo',
        tipo: 'problema',
        titulo: 'Caso: "cadê meu e-mail?"',
        texto:
          'A pessoa leu "compra confirmada", mas o e-mail ainda não chegou, e ela abre um chamado no suporte. Por alguns segundos, as partes do sistema discordam: o pedido está confirmado e o e-mail, pendente. Isso é consistência eventual.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['fila', 'worker', 'email'] }],
        rotulos: {
          cliente: { texto: 'cadê meu e-mail?', tom: 'alerta' },
          pagamento: 'precisa: 300 ms',
          'api-fila': 'publicar 5 ms',
          fila: '1 mensagem',
          email: { texto: 'pendente', tom: 'alerta' },
        },
        metricas: [
          { rotulo: 'Pedido', valor: 'confirmado' },
          { rotulo: 'E-mail', valor: 'pendente' },
        ],
      },
      {
        id: 'status',
        tipo: 'solucao',
        titulo: 'Mostrar o status',
        texto:
          'A API devolve o id do pedido junto com "compra confirmada", e a página consulta GET /pedidos/42 para mostrar o andamento: "e-mail a caminho". A pessoa sabe o que esperar, sem abrir chamado.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['cliente', 'api'], idaEVolta: true }],
        rotulos: {
          cliente: { texto: 'e-mail a caminho', tom: 'ok' },
          api: { texto: 'GET /pedidos/42', tom: 'ok' },
          pagamento: 'precisa: 300 ms',
          'api-fila': 'publicar 5 ms',
          fila: '1 mensagem',
          email: 'pendente',
        },
        metricas: [
          { rotulo: 'Pedido', valor: 'confirmado' },
          { rotulo: 'E-mail', valor: 'a caminho' },
        ],
      },
      {
        id: 'resumo',
        tipo: 'resumo',
        titulo: 'Responder agora, trabalhar depois',
        texto:
          'A fila tira do caminho da resposta o trabalho que pode esperar. Em troca, você cuida de novas tentativas, de mensagens duplicadas e de um sistema que, por alguns segundos, discorda de si mesmo.',
        visiveis: [...tudo],
        rotulos: {
          cliente: 'compra confirmada',
          pagamento: 'precisa: 300 ms',
          'api-fila': 'publicar 5 ms',
          fila: '0 mensagens',
          email: '4 s',
        },
        metricas: [{ rotulo: 'Resposta', valor: '325 ms' }],
        blocos: [
          {
            forma: 'comparacao',
            colunas: ['Síncrono', 'Assíncrono'],
            linhas: [
              { rotulo: 'A resposta', valores: ['espera todo o trabalho', 'sai na hora, com "recebido"'] },
              { rotulo: 'Dependência lenta', valores: ['deixa a resposta lenta', 'atrasa só o trabalho'] },
              { rotulo: 'Dependência fora do ar', valores: ['derruba a resposta', 'a mensagem espera na fila'] },
              { rotulo: 'O custo', valores: ['nenhum extra', 'retry, duplicados e consistência eventual'] },
            ],
          },
        ],
      },
    ],
  }),
  questionario: [
    {
      enunciado: 'Qual parte do checkout deve continuar síncrona?',
      alternativas: [
        {
          texto: 'A aprovação do pagamento.',
          explicacao: 'Isso. A resposta "compra confirmada" depende dela.',
          correta: true,
        },
        {
          texto: 'O envio do e-mail de confirmação.',
          explicacao: 'A resposta não depende do e-mail. Ele pode sair alguns segundos depois, por um worker.',
        },
        {
          texto: 'A atualização das recomendações de produtos.',
          explicacao: 'Ninguém espera as recomendações para concluir a compra. É trabalho para depois.',
        },
      ],
    },
    {
      enunciado: 'O worker cai no meio do envio. O que evita perder o e-mail?',
      alternativas: [
        {
          texto: 'A API tenta enviar de novo.',
          explicacao: 'A API já respondeu e esqueceu o pedido. Quem guarda o trabalho pendente é a fila.',
        },
        {
          texto: 'A mensagem só sai da fila depois que o worker confirma.',
          explicacao: 'Isso. Sem a confirmação, a mensagem volta para a fila e outro worker tenta de novo.',
          correta: true,
        },
        {
          texto: 'A pessoa recarrega a página.',
          explicacao: 'Recarregar a página não refaz o envio, e ninguém deveria precisar fazer isso.',
        },
      ],
    },
    {
      enunciado:
        'A API responde "confirmado", e o e-mail chega 5 s depois. Como se chama esse intervalo em que as partes discordam?',
      alternativas: [
        {
          texto: 'Latência de cauda.',
          explicacao: 'Latência de cauda é o tempo das chamadas mais lentas (p99). Aqui, a resposta foi rápida.',
        },
        {
          texto: 'Condição de corrida.',
          explicacao:
            'Condição de corrida é quando dois processos disputam o mesmo dado e o resultado depende da ordem.',
        },
        {
          texto: 'Consistência eventual.',
          explicacao: 'Isso. As partes ficam diferentes por um tempo, mas chegam ao mesmo estado no fim.',
          correta: true,
        },
      ],
    },
  ],
  recursos: ['padrao-de-request-reply-assincrono', 'padrao-de-nivelamento-de-carga-baseado-em-fila'],
}
