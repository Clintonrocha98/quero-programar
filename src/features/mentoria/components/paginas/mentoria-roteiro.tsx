import { Callout } from '@/components/callout'
import { RoteiroSessao } from '@/features/mentoria/components/roteiro-sessao'
import { CardapioTemas } from '@/features/mentoria/components/cardapio-temas'
import { ListaEmCartoes } from '@/features/mentoria/components/lista-em-cartoes'

export function MentoriaRoteiro() {
  return (
    <>
      <p>
        Um roteiro dá segurança para quem mentora pela primeira vez e evita a conversa sem rumo. Ele é um guia, não uma
        regra. Adapte à vontade.
      </p>

      <RoteiroSessao />

      <CardapioTemas titulo="Sem tema para hoje?">
        <p>Se a pessoa chegou sem pauta, escolham juntos um dos temas abaixo.</p>
      </CardapioTemas>

      <h2>Dicas para o tempo render</h2>
      <ListaEmCartoes variante="dica">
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
      </ListaEmCartoes>

      <Callout type="tip">
        <p>
          Depois de algumas conversas, você vai ajustar o roteiro ao seu jeito. Esse é o objetivo: ele serve para
          começar, não para prender.
        </p>
      </Callout>
    </>
  )
}
