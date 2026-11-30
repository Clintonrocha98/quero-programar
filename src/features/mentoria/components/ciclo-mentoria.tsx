import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Repeat } from 'lucide-react'
import { cn } from '@/lib/utils'
import { gsap } from '@/lib/gsap'
import { spinOnce } from '@/lib/animations'
import { useEntranceMotion } from '@/hooks/use-entrance-motion'
import { gruposModelo, modelos } from '@/features/mentoria/data/mentoria-modelos'
import { frequenciaAberta } from '@/features/mentoria/data/mentoria-guias'

interface CicloMentoriaProps {
  destino: 'pagina-modelos' | 'mesma-pagina'
  titulo?: string
}

function contarModelos(quantidade: number) {
  return quantidade === 1 ? '1 modelo' : `${quantidade} modelos`
}

function Etapas({ destino }: Pick<CicloMentoriaProps, 'destino'>) {
  const listaRef = useRef<HTMLOListElement>(null)

  useEntranceMotion(
    () => {
      const revelar = gsap.timeline({ scrollTrigger: { trigger: listaRef.current, start: 'top 85%', once: true } })
      const preencher = { duration: 0.3, ease: 'power2.out', stagger: 0.15 }
      revelar
        .from('[data-connector="y"]', { scaleY: 0, ...preencher }, 0)
        .from('[data-connector="x"]', { scaleX: 0, ...preencher }, 0)
        .add(spinOnce('[data-repeat]'), 0.45)
    },
    { scope: listaRef },
  )

  return (
    <ol ref={listaRef} className="grid gap-2 md:grid-cols-4 md:gap-4">
      {gruposModelo.map((grupo, indice) => {
        const quantidade = modelos.filter((modelo) => modelo.grupo === grupo.id).length
        const temProxima = indice < gruposModelo.length - 1
        const etapaQueRepete = grupo.id === 'sessao'
        const alvo = destino === 'pagina-modelos' ? `/mentoria/modelos#grupo-${grupo.id}` : `#grupo-${grupo.id}`
        const preenchimento = 'absolute inset-0 bg-gradient-to-r from-steel-blue-light to-cyan-accent'

        return (
          <li key={grupo.id} className="relative">
            {temProxima && (
              <>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-2 left-[1.3125rem] w-0.5 overflow-hidden bg-metal-700 md:hidden',
                    etapaQueRepete ? 'top-[3.5rem]' : 'top-[2.75rem]',
                  )}
                >
                  <span data-connector="y" className={cn(preenchimento, 'origin-top bg-gradient-to-b')} />
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -right-4 top-[1.3125rem] hidden h-0.5 overflow-hidden bg-metal-700 md:block',
                    etapaQueRepete ? 'left-[4.25rem]' : 'left-[2.75rem]',
                  )}
                >
                  <span data-connector="x" className={cn(preenchimento, 'origin-left')} />
                </span>
              </>
            )}

            <Link
              to={alvo}
              className={cn(
                'flex gap-3 rounded-lg p-2 !no-underline transition-colors hover:bg-metal-800/40 md:flex-col',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue-light',
              )}
            >
              <span className="flex w-7 flex-shrink-0 flex-col items-center gap-1 md:w-auto md:flex-row md:gap-1.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-steel-blue-light/60 bg-metal-900 text-sm font-semibold tabular-nums text-metal-100">
                  {indice + 1}
                </span>
                {etapaQueRepete && (
                  <Repeat data-repeat aria-hidden="true" className="h-4 w-4 text-cyan-accent" />
                )}
              </span>
              <span className="flex min-w-0 flex-col gap-1 font-normal">
                <span className="font-semibold text-metal-100">{grupo.titulo}</span>
                <span className="text-sm leading-relaxed text-metal-300">{grupo.descricao}</span>
                {etapaQueRepete && (
                  <span className="text-sm leading-relaxed text-metal-300">{frequenciaAberta}</span>
                )}
                <span className="text-xs text-metal-300">{contarModelos(quantidade)}</span>
              </span>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}

export function CicloMentoria({ destino, titulo }: CicloMentoriaProps) {
  if (!titulo) {
    return (
      <nav aria-label="Etapas da mentoria" className="not-prose my-8">
        <Etapas destino={destino} />
      </nav>
    )
  }

  return (
    <section aria-labelledby="ciclo-mentoria-titulo" className="not-prose space-y-4">
      <h2 id="ciclo-mentoria-titulo" className="text-xl font-bold text-metal-100 sm:text-2xl">
        {titulo}
      </h2>
      <Etapas destino={destino} />
    </section>
  )
}
