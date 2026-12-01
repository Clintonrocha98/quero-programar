import { Link } from 'react-router-dom'
import { Callout } from '@/components/callout'
import { LearningPath, LearningPathItem } from '@/components/learning-path'
import { DegrauAFrente } from '@/features/mentoria/components/degrau-a-frente'
import { PedidoComparado } from '@/features/mentoria/components/pedido-comparado'
import { ListaEmCartoes } from '@/features/mentoria/components/lista-em-cartoes'
import { MomentosSessao, MomentoSessao } from '@/features/mentoria/components/momentos-sessao'
import { ConversaOuVarias, FormaConversa } from '@/features/mentoria/components/conversa-ou-varias'
import { ComeceAgora } from '@/features/mentoria/components/comece-agora'

export function MentoriaComoSerMentorado() {
  return (
    <>
      <h2>Por que procurar uma mentoria</h2>
      <p>
        Estudar sozinho funciona até certo ponto. Depois, aparecem dúvidas que nenhum tutorial responde: por onde
        seguir, o que priorizar, se o seu currículo faz sentido, como se preparar para a primeira entrevista.
      </p>
      <p>Uma conversa com quem já passou por isso economiza tempo e tira peso das suas decisões.</p>
      <p>
        E você não precisa procurar alguém muito experiente. Vale pedir para quem passou há pouco tempo pela etapa que
        você vive agora. Isso vale por tema, não por cargo.
      </p>

      <DegrauAFrente perspectiva="mentorado" disposicao="lado-a-lado" />

      <p>
        Quem passou por isso há pouco tempo ainda lembra do que confunde, das dúvidas que teve e do que ninguém
        explicava. Costuma ter a agenda mais livre do que alguém com muitos anos de carreira, e o pedido parece menor. A
        conversa fica mais leve para os dois lados.
      </p>

      <h2>Como encontrar e pedir</h2>
      <LearningPath className="mb-6">
        <LearningPathItem>
          <p>
            <strong>Olhe para quem está perto.</strong> Colegas de curso ou de trabalho, pessoas da comunidade que você
            frequenta, quem posta sobre o tema que você quer aprender. Use a rede onde você já está.
          </p>
        </LearningPathItem>
        <LearningPathItem>
          <p>
            <strong>Faça um pedido pequeno e específico.</strong>
          </p>
          <PedidoComparado
            vago="Você pode ser meu mentor?"
            especifico="Posso te apresentar meu projeto de lista de tarefas em 30 minutos e ouvir o que você melhoraria?"
          />
          <p>Comece com uma conversa. Se fizer sentido, vocês combinam mais.</p>
        </LearningPathItem>
        <LearningPathItem>
          <p>
            <strong>Diga por que escolheu a pessoa.</strong> Uma frase sobre o que você viu dela mostra que o pedido não
            é genérico.
          </p>
        </LearningPathItem>
        <LearningPathItem isLast>
          <p>
            <strong>Aceite um não.</strong> A pessoa pode estar sem tempo ou não dominar o tema. Agradeça e siga para a
            próxima. Um não ao pedido não é um não a você.
          </p>
        </LearningPathItem>
      </LearningPath>

      <p>
        Para começar, use o modelo de <Link to="/mentoria/modelos#pedido-direto">pedido direto</Link>.
      </p>

      <Callout type="tip">
        <p>
          Antes de pedir, escreva em uma frase o que você quer resolver. Se não conseguir, a conversa provavelmente vai
          ficar sem rumo.
        </p>
      </Callout>

      <h2>A mentalidade de quem é mentorado</h2>
      <ListaEmCartoes variante="principio">
        <ul>
          <li>
            <strong>Você é dono da relação.</strong> Você marca, manda a pauta, conduz o próximo passo e manda o resumo.
            Isso deixa a mentoria leve para quem mentora.
          </li>
          <li>
            <strong>Chegue com perguntas.</strong> Quanto mais clara a pergunta, mais útil a resposta.
          </li>
          <li>
            <strong>Tente antes de perguntar.</strong> Mostre o que você já fez. Isso muda o nível da conversa.
          </li>
          <li>
            <strong>Teste os conselhos.</strong> Coloque em prática e volte contando o que aconteceu, inclusive se não
            deu certo.
          </li>
          <li>
            <strong>A decisão é sua.</strong> Conselho é uma opinião. Ouça, pense e decida o que faz sentido para você.
          </li>
        </ul>
      </ListaEmCartoes>

      <h2>Antes, durante e depois da sessão</h2>
      <MomentosSessao rotulo="Momentos da sessão" tom="mentorado">
        <MomentoSessao id="antes">
          <ul>
            <li>
              <strong>Mande a pauta.</strong> Alguns dias antes, envie o que quer conversar. Use o modelo de{' '}
              <Link to="/mentoria/modelos#pauta-pre-sessao">pauta antes da sessão</Link>.
            </li>
            <li>
              <strong>Escolha um tema principal.</strong> Se tiver vários, coloque em ordem de prioridade.
            </li>
            <li>
              <strong>Prepare o material.</strong> Link do currículo, do projeto ou do código, se for o caso.
            </li>
            <li>
              <strong>Confira o roteiro.</strong> Dê uma olhada no <Link to="/mentoria/roteiro">roteiro da sessão</Link>{' '}
              para saber como a conversa vai andar.
            </li>
          </ul>
        </MomentoSessao>
        <MomentoSessao id="durante">
          <ul>
            <li>
              <strong>Anote.</strong> Você vai esquecer metade do que ouvir se não escrever.
            </li>
            <li>
              <strong>Seja honesto sobre o que não fez.</strong> Se o próximo passo da última conversa não saiu, diga.
              Entender o que travou é útil.
            </li>
            <li>
              <strong>Pergunte quando não entender.</strong> Não finja que entendeu para não parecer leigo.
            </li>
            <li>
              <strong>Cuide do tempo.</strong> Respeite o horário combinado.
            </li>
            <li>
              <strong>Saia com um próximo passo.</strong> Uma ação pequena, que você escolhe e consegue fazer.
            </li>
          </ul>
        </MomentoSessao>
        <MomentoSessao id="depois">
          <ul>
            <li>
              <strong>Mande o resumo.</strong> No mesmo dia, se der: o que vocês falaram e qual é o seu próximo passo.
              Use o modelo de <Link to="/mentoria/modelos#resumo-pos-sessao">resumo depois da sessão</Link>.
            </li>
            <li>
              <strong>Faça o próximo passo.</strong> É ele que transforma a conversa em resultado.
            </li>
            <li>
              <strong>Agradeça.</strong> A pessoa doou tempo para você. Um obrigado sincero faz diferença.
            </li>
          </ul>
          <Callout type="tip">
            <p>O resumo também serve para você. Releia antes da próxima conversa e veja o quanto já andou.</p>
          </Callout>
        </MomentoSessao>
      </MomentosSessao>

      <h2>Uma conversa ou várias</h2>
      <ConversaOuVarias>
        <FormaConversa tipo="unica" titulo="Se for uma conversa única">
          <ul>
            <li>Escolha um problema só e vá direto ao ponto.</li>
            <li>Chegue com a pauta pronta e o material à mão.</li>
            <li>Pergunte, no fim, se pode voltar a falar com a pessoa depois.</li>
          </ul>
        </FormaConversa>
        <FormaConversa tipo="longa" titulo="Se for uma mentoria mais longa">
          <ul>
            <li>Mantenha a constância. Marque a próxima conversa antes de terminar a atual.</li>
            <li>Volte sempre com o resultado do próximo passo, mesmo que pequeno.</li>
            <li>Se precisar de uma pausa, avise. Não suma.</li>
            <li>
              Quando sentir que já anda sozinho naquele tema, encerre. Isso não é ingratidão, é sinal de que a mentoria
              deu certo. Use o modelo para <Link to="/mentoria/modelos#pausar-encerrar">pausar ou encerrar</Link>.
            </li>
          </ul>
        </FormaConversa>
      </ConversaOuVarias>

      <h2>Limites e cuidados</h2>
      <ListaEmCartoes variante="limite">
        <ul>
          <li>
            <strong>Respeite o tempo da pessoa.</strong> Chegue no horário, termine no horário e não espere resposta
            imediata fora das sessões.
          </li>
          <li>
            <strong>Não peça para fazerem por você.</strong> Nem tarefa, nem projeto, nem teste técnico. Peça revisão
            depois que você terminar.
          </li>
          <li>
            <strong>Não suma sem avisar.</strong> Se não puder ir ou quiser parar, mande uma mensagem.
          </li>
          <li>
            <strong>A decisão final é sua.</strong> Quem mentora ajuda a pensar, mas quem vive com a escolha é você.
          </li>
        </ul>
      </ListaEmCartoes>

      <Callout type="warning">
        <p>
          Mentoria não é terapia. Se você estiver passando por sofrimento, quem mentora pode acolher, mas não vai
          conseguir resolver. Procure ajuda profissional. O CVV atende 24 horas: ligação gratuita para o 188 ou chat em{' '}
          <a href="https://cvv.org.br">cvv.org.br</a>.
        </p>
      </Callout>

      <ComeceAgora acao={{ rotulo: 'Abrir o pedido direto', href: '/mentoria/modelos#pedido-direto' }}>
        <ol>
          <li>Pense em uma pessoa que passou há pouco tempo pela etapa que você vive agora.</li>
          <li>Escreva em uma frase o que quer resolver.</li>
          <li>
            Copie o <Link to="/mentoria/modelos#pedido-direto">pedido direto</Link>, ajuste ao seu jeito e mande hoje.
          </li>
          <li>Quando ela aceitar, marque a primeira conversa e mande a pauta.</li>
        </ol>
      </ComeceAgora>
    </>
  )
}
