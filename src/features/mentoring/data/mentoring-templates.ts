import type { Role } from './mentoring-guides'

export type TemplateGroup = 'entrada' | 'combinado' | 'sessao' | 'saida'

export type Sender = Role | 'both'

export interface MessageTemplate {
  id: string
  group: TemplateGroup
  title: string
  sender: Sender
  when: string
  text: string
}

export const templateGroups: { id: TemplateGroup; title: string; description: string }[] = [
  {
    id: 'entrada',
    title: 'Entrada',
    description: 'Para começar: oferecer mentoria ou pedir uma conversa.',
  },
  {
    id: 'combinado',
    title: 'Combinado',
    description: 'Para deixar claro, por escrito, como vocês vão conversar.',
  },
  {
    id: 'sessao',
    title: 'Sessão',
    description: 'Para antes e depois de cada conversa.',
  },
  {
    id: 'saida',
    title: 'Saída',
    description: 'Para dizer não, pausar ou encerrar com gentileza.',
  },
]

export const templates: MessageTemplate[] = [
  {
    id: 'oferta-publica',
    group: 'entrada',
    title: 'Oferta pública de mentoria',
    sender: 'mentor',
    when: 'Quando você quer avisar, num post ou numa comunidade, que está disponível para mentorar.',
    text: `Estou abrindo espaço para mentorar quem está começando em [tema].

Tenho [tempo] de experiência nisso e lembro bem das dúvidas do começo. Não sei tudo, mas posso contar o que funcionou e o que deu errado comigo.

Como funciona:
- Conversas de [duração], [frequência]
- Pelo [canal]
- Para quem está começando, sem pré-requisito

Se fizer sentido para você, me manda uma mensagem contando em que momento você está e o que quer conversar.`,
  },
  {
    id: 'pedido-direto',
    group: 'entrada',
    title: 'Pedido direto de conversa',
    sender: 'mentee',
    when: 'Quando você quer pedir uma conversa para uma pessoa específica, por mensagem privada.',
    text: `Oi, [nome]! Tudo bem?

Meu nome é [seu nome] e estou [momento atual, ex.: estudando programação há 4 meses].

Vi que você [como conheceu a pessoa] e queria conversar com você sobre [tema].

Você toparia uma conversa de [duração] nas próximas semanas? Posso me adaptar ao seu horário.

Se agora não der, tudo bem, de verdade. Obrigado por ler até aqui!`,
  },
  {
    id: 'combinado',
    group: 'combinado',
    title: 'Combinado da mentoria',
    sender: 'both',
    when: 'Depois da primeira conversa, quando vocês decidem continuar.',
    text: `Combinado da nossa mentoria:

- Frequência: [frequência]
- Duração: [duração]
- Canal: [canal]
- Entre as conversas: [como e quando dá para mandar mensagem]
- Pauta: [nome do mentorado] manda antes de cada conversa
- Resumo: [nome do mentorado] manda depois de cada conversa
- Para remarcar ou pausar: avisar com [antecedência] pelo [canal]

Podemos rever este combinado quando quisermos.`,
  },
  {
    id: 'pauta-pre-sessao',
    group: 'sessao',
    title: 'Pauta antes da sessão',
    sender: 'mentee',
    when: 'Um ou dois dias antes de cada conversa.',
    text: `Oi, [nome]! Pauta da nossa conversa de [data]:

O que fiz desde a última conversa:
- [o que você fez]

Onde travei:
- [onde travou]

O que quero conversar hoje:
- [tema]

Uma pergunta específica:
- [pergunta]`,
  },
  {
    id: 'resumo-pos-sessao',
    group: 'sessao',
    title: 'Resumo depois da sessão',
    sender: 'mentee',
    when: 'No mesmo dia da conversa, enquanto você ainda lembra dos detalhes.',
    text: `Resumo da conversa de [data]

O que conversamos:
- [assuntos]

O que aprendi:
- [ponto 1]
- [ponto 2]

Próximo passo: [ação pequena] até [data]

Próxima conversa: [data]

Obrigado pelo seu tempo!`,
  },
  {
    id: 'recusar-pedido',
    group: 'saida',
    title: 'Recusar um pedido',
    sender: 'mentor',
    when: 'Quando alguém pede mentoria e você não tem tempo ou não é a pessoa certa para o tema.',
    text: `Oi, [nome]! Obrigado por pensar em mim, fico feliz com o convite.

Agora eu não consigo [motivo curto, ex.: assumir mais uma conversa].

Uma ideia: [indicação de pessoa, comunidade ou material]. Ou, se ainda fizer sentido, me procura de novo em [quando].

Boa sorte com [tema]!`,
  },
  {
    id: 'pausar-encerrar',
    group: 'saida',
    title: 'Pausar ou encerrar',
    sender: 'both',
    when: 'Quando um dos dois precisa dar um tempo ou sente que a mentoria cumpriu o papel.',
    text: `Oi, [nome]! Obrigado por todas as nossas conversas.

Preciso [pausar / encerrar] a mentoria por [motivo curto].

Olhando para trás, você evoluiu muito em [o que evoluiu]. Foi bom acompanhar isso de perto.

A porta fica aberta: se quiser conversar de novo em [quando], é só me chamar.`,
  },
]
