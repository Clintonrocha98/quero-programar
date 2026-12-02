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
  minutos: 10,
  objetivos: [
    { texto: 'Separar o que a resposta precisa do que pode esperar.', passo: 1 },
    { texto: 'Ver como uma fila separa quem pede de quem faz o trabalho.', passo: 2 },
    { texto: 'Entender o que acontece quando o worker falha.', passo: 5 },
    { texto: 'Conhecer o custo: consistência eventual e acompanhamento do status.', passo: 6 },
  ],
  cena: definirCena({
    entidades: {
      cliente: { rotulo: 'Navegador', tipo: 'cliente', g: [0, 4] },
      api: { rotulo: 'API', tipo: 'servidor', g: [3.5, 4] },
      pagamento: { rotulo: 'Pagamento', tipo: 'servico', g: [3.5, 0.5] },
      fila: { rotulo: 'Fila', tipo: 'fila', g: [7, 4] },
      worker: { rotulo: 'Worker', tipo: 'worker', g: [7, 0.5] },
      email: { rotulo: 'E-mail', tipo: 'servico', g: [10.5, 0.5] },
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
        id: 'separar',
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
        titulo: 'Deixar um recado na fila',
        texto:
          'Em vez de chamar o serviço de e-mail, a API grava uma mensagem numa fila: "pedido 42 confirmado, enviar e-mail". Uma fila (queue) guarda mensagens em ordem até alguém buscar. Gravar nela leva poucos milissegundos.',
        visiveis: ['cliente', 'api', 'pagamento', 'fila', 'cliente-api', 'api-pagamento', 'api-fila'],
        fluxos: [{ rota: ['api', 'fila'] }],
        rotulos: { fila: '1 mensagem' },
        metricas: [
          { rotulo: 'Pagamento', valor: '300 ms' },
          { rotulo: 'Publicar', valor: '5 ms' },
        ],
      },
      {
        id: 'responder',
        titulo: 'Responder na hora',
        texto:
          'A API responde sem esperar o e-mail. A compra levou 325 ms, mesmo que o serviço de e-mail esteja lento ou fora do ar.',
        visiveis: ['cliente', 'api', 'pagamento', 'fila', 'cliente-api', 'api-pagamento', 'api-fila'],
        fluxos: [{ rota: ['api', 'cliente'], resposta: true }],
        rotulos: { fila: '1 mensagem', cliente: 'compra confirmada' },
        metricas: [{ rotulo: 'Resposta', valor: '325 ms' }],
      },
      {
        id: 'worker',
        titulo: 'Um worker faz o trabalho',
        texto:
          'Um worker (processo que roda em segundo plano) busca a mensagem na fila e chama o serviço de e-mail. Se o e-mail demora 4 s, quem espera é o worker, não a pessoa que comprou.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['fila', 'worker', 'email'] }],
        rotulos: { fila: '0 mensagens', email: '4 s' },
        metricas: [
          { rotulo: 'Resposta', valor: '325 ms' },
          { rotulo: 'E-mail enviado', valor: '≈ 4 s depois' },
        ],
      },
      {
        id: 'falha',
        titulo: 'E se o worker falhar?',
        texto:
          'O serviço de e-mail cai. O worker não confirma a mensagem, e ela volta para a fila para uma nova tentativa (retry). Nenhum pedido se perdeu, e o checkout seguiu funcionando. Atenção: uma nova tentativa pode mandar o mesmo e-mail duas vezes.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['fila', 'worker', 'email'] }, { rota: ['worker', 'fila'] }],
        rotulos: { email: 'fora do ar', fila: '1 mensagem (retry)' },
        metricas: [
          { rotulo: 'Compras afetadas', valor: '0' },
          { rotulo: 'Na fila', valor: '1' },
        ],
      },
      {
        id: 'custo',
        titulo: 'O preço de não esperar',
        texto:
          'A pessoa leu "compra confirmada", mas o e-mail ainda não chegou. Por alguns segundos, as partes do sistema discordam: isso é consistência eventual. Se a pessoa precisa acompanhar o trabalho, a API devolve um id e um endereço para consultar o status.',
        visiveis: [...tudo],
        fluxos: [{ rota: ['cliente', 'api'], idaEVolta: true }],
        rotulos: { api: 'GET /pedidos/42', email: 'pendente' },
        metricas: [
          { rotulo: 'Pedido', valor: 'confirmado' },
          { rotulo: 'E-mail', valor: 'pendente' },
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
