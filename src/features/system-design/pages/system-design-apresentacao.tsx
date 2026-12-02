import { Link } from 'react-router-dom'
import { ArrowRight, Network } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { useHoverMotion } from '@/hooks/use-hover-motion'
import { cn } from '@/lib/utils'
import {
  modulosSystemDesign,
  niveisSystemDesign,
  topicosSystemDesign,
  type IdModuloSystemDesign,
  type IdNivelSystemDesign,
} from '@/data/system-design'
import { primeiroTopicoDoNivel, topicosEmOrdem } from '@/features/system-design/lib/system-design-catalogo'

const perfis: Record<IdNivelSystemDesign, string> = {
  iniciante:
    'Você já fez uma API e quer entender o que acontece entre o clique e a resposta. É o que a entrevista de júnior pergunta.',
  intermediario:
    'Você já trabalha com backend e precisa desenhar um fluxo que não perde nem duplica dados quando algo falha. É o que a entrevista de pleno cobra.',
  avancado:
    'Você projeta sistemas que rodam em várias máquinas e decide que garantia cada parte oferece. É o que a entrevista de sênior cobra.',
}

const niveis = Object.entries(niveisSystemDesign) as [IdNivelSystemDesign, string][]
const modulos = Object.entries(modulosSystemDesign) as [IdModuloSystemDesign, string][]

export default function SystemDesignApresentacao() {
  const movimentoLink = useHoverMotion([{ target: '[data-hover-arrow]', hover: { x: 4 }, duration: 0.15 }])

  return (
    <div className="space-y-14">
      <header className="space-y-4">
        <h1 className="flex items-center gap-3 text-4xl font-bold tracking-tight text-metal-100">
          <Network className="h-10 w-10 text-steel-blue-light" aria-hidden="true" />
          System Design
        </h1>
        <p className="max-w-3xl text-xl font-medium leading-relaxed text-metal-100">
          Como as partes de um sistema (servidores, banco, cache, filas) se conectam para aguentar carga e falha.
        </p>
        <p className="max-w-3xl text-lg leading-relaxed text-metal-300">
          Cada tópico parte de um problema concreto e mostra a solução numa cena passo a passo, com código em várias
          linguagens, um caso do mundo real e um questionário. Para quem se prepara para entrevista técnica e para quem
          estuda sozinho.
        </p>
      </header>

      <section aria-labelledby="piso-titulo">
        <Card>
          <div className="space-y-3 p-6">
            <h2 id="piso-titulo" className="text-xl font-bold text-metal-100">
              Antes de começar
            </h2>
            <p className="text-metal-300">
              Esta seção assume que você já escreveu um programa simples e já consumiu uma API web: sabe o que são
              request, response e JSON. Os termos acima disso (DNS, load balancer, fila) são explicados quando aparecem.
            </p>
            <p className="text-metal-300">
              Ainda não chegou aí?{' '}
              <Link to="/plano-de-estudos" className="font-semibold text-steel-blue-light hover:underline">
                Comece pelo Plano de Estudos
              </Link>{' '}
              e volte depois.
            </p>
          </div>
        </Card>
      </section>

      <section aria-labelledby="niveis-titulo" className="space-y-4">
        <h2 id="niveis-titulo" className="text-2xl font-bold text-metal-100">
          Escolha pelo nível
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {niveis.map(([nivel, rotulo]) => {
            const primeiro = primeiroTopicoDoNivel(nivel)

            return (
              <Card key={nivel} className={cn('h-full', !primeiro && 'opacity-70')}>
                <div className="flex h-full flex-col gap-3 p-5">
                  <h3 className="text-lg font-semibold text-metal-100">{rotulo}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-metal-300">{perfis[nivel]}</p>
                  {primeiro ? (
                    <Link
                      to={`/system-design/${primeiro}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-steel-blue-light hover:no-underline"
                      {...movimentoLink}
                    >
                      Começar por {topicosSystemDesign[primeiro].titulo}
                      <ArrowRight data-hover-arrow className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : (
                    <span className="font-mono text-xs text-metal-500">em breve</span>
                  )}
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="mapa-titulo" className="space-y-4">
        <div className="space-y-1">
          <h2 id="mapa-titulo" className="text-2xl font-bold text-metal-100">
            Mapa da seção
          </h2>
          <p className="text-metal-300">
            A ordem é uma sugestão, não uma trilha: cada tópico é uma página solta, e você lê na ordem que quiser.
          </p>
        </div>
        <ol className="space-y-3">
          {modulos.map(([modulo, rotulo], posicao) => {
            const topicos = topicosEmOrdem.filter((slug) => topicosSystemDesign[slug].modulo === modulo)

            return (
              <li
                key={modulo}
                className="flex flex-col gap-2 rounded-lg border border-metal-800 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-4"
              >
                <span className="flex items-baseline gap-2 sm:w-56 sm:flex-shrink-0">
                  <span className="font-mono text-xs text-metal-500 tabular-nums">{posicao + 1}.</span>
                  <span className="font-semibold text-metal-100">{rotulo}</span>
                </span>
                {topicos.length > 0 ? (
                  <span className="flex flex-wrap gap-x-4 gap-y-1">
                    {topicos.map((slug) => (
                      <Link
                        key={slug}
                        to={`/system-design/${slug}`}
                        className="text-sm text-steel-blue-light hover:underline"
                      >
                        {topicosSystemDesign[slug].titulo}
                      </Link>
                    ))}
                  </span>
                ) : (
                  <span className="font-mono text-xs text-metal-500">em breve</span>
                )}
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
