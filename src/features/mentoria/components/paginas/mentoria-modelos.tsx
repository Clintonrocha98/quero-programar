import { Callout } from '@/components/callout'
import { ModelosLista } from '@/features/mentoria/components/modelos-lista'
import { CicloMentoria } from '@/features/mentoria/components/ciclo-mentoria'
import { CampoDestacado } from '@/features/mentoria/components/campo-destacado'

export function MentoriaModelos() {
  return (
    <>
      <p>
        A parte mais difícil costuma ser mandar a primeira mensagem. Estes modelos destravam cada passo: entrar,
        combinar, conduzir as sessões e sair.
      </p>

      <CicloMentoria destino="mesma-pagina" />

      <p>
        Pegue o que precisa agora. Troque o que está entre <CampoDestacado>[colchetes]</CampoDestacado>, adapte ao seu
        jeito de falar e use na rede onde você já está.
      </p>

      <Callout type="tip">
        <p>
          Personalize sempre. Uma mensagem genérica demais parece spam. Uma frase sobre a pessoa ou sobre o seu momento
          já faz a mensagem ser lida com outro cuidado.
        </p>
      </Callout>

      <ModelosLista />
    </>
  )
}
