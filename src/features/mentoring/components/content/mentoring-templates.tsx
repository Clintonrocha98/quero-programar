import { Callout } from '@/components/callout'
import { TemplateList } from '@/features/mentoring/components/template-list'
import { MentoringCycle } from '@/features/mentoring/components/mentoring-cycle'
import { HighlightedField } from '@/features/mentoring/components/highlighted-field'

export function MentoringTemplates() {
  return (
    <>
      <p>
        A parte mais difícil costuma ser mandar a primeira mensagem. Estes modelos destravam cada passo: entrar,
        combinar, conduzir as sessões e sair.
      </p>

      <MentoringCycle target="same-page" />

      <p>
        Pegue o que precisa agora. Troque o que está entre <HighlightedField>[colchetes]</HighlightedField>, adapte ao
        seu jeito de falar e use na rede onde você já está.
      </p>

      <Callout type="tip">
        <p>
          Personalize sempre. Uma mensagem genérica demais parece spam. Uma frase sobre a pessoa ou sobre o seu momento
          já faz a mensagem ser lida com outro cuidado.
        </p>
      </Callout>

      <TemplateList />
    </>
  )
}
