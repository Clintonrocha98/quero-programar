import { Callout } from '@/components/callout'
import { SessionScript } from '@/features/mentoring/components/session-script'
import { TopicMenu } from '@/features/mentoring/components/topic-menu'
import { CardList } from '@/features/mentoring/components/card-list'

export function MentoringScript() {
  return (
    <>
      <p>
        Um roteiro dá segurança para quem mentora pela primeira vez e evita a conversa sem rumo. Ele é um guia, não uma
        regra. Adapte à vontade.
      </p>

      <SessionScript />

      <TopicMenu title="Sem tema para hoje?">
        <p>Se a pessoa chegou sem pauta, escolham juntos um dos temas abaixo.</p>
      </TopicMenu>

      <h2>Dicas para o tempo render</h2>
      <CardList variant="tip">
        <ul>
          <li>
            <strong>Combine quem controla o tempo.</strong> Pode ser qualquer um dos dois, mas alguém precisa olhar o
            relógio.
          </li>
          <li>
            <strong>Guarde os 5 minutos finais.</strong> Eles são para definir o próximo passo. Não deixe a conversa
            engolir esse momento.
          </li>
          <li>
            <strong>Um tema por vez.</strong> Se surgir outro assunto importante, anote para a próxima conversa.
          </li>
          <li>
            <strong>Terminar antes está tudo bem.</strong> Se o tema do dia acabou cedo, encerre. Tempo sobrando não
            precisa ser preenchido.
          </li>
          <li>
            <strong>Passou do horário? Pergunte.</strong> Antes de esticar, confirme se a outra pessoa pode continuar.
          </li>
        </ul>
      </CardList>

      <Callout type="tip">
        <p>
          Depois de algumas conversas, você vai ajustar o roteiro ao seu jeito. Esse é o objetivo: ele serve para
          começar, não para prender.
        </p>
      </Callout>
    </>
  )
}
