import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { Tag } from '@/components/ui/tag'
import { modulosSystemDesign, niveisSystemDesign, topicosSystemDesign } from '@/data/system-design'
import type { SlugTopicoSystemDesign } from '@/data/system-design'
import { MetricasCena } from '@/features/system-design/components/metricas-cena'
import { Objetivos } from '@/features/system-design/components/objetivos'
import { usePassoCena } from '@/features/system-design/hooks/use-passo-cena'
import { mudancasDoPasso } from '@/features/system-design/lib/system-design-cena'
import type { ConteudoTopico } from '@/features/system-design/types/system-design'

interface AbaPassoProps {
  slug: SlugTopicoSystemDesign
  conteudo: ConteudoTopico
}

export function AbaPasso({ slug, conteudo }: AbaPassoProps) {
  const { cena, objetivos, minutos, Gancho } = conteudo
  const meta = topicosSystemDesign[slug]
  const total = cena.passos.length
  const { indice } = usePassoCena(total)
  const passo = cena.passos[indice] ?? cena.passos[0]
  const mudancas = mudancasDoPasso(cena, indice)

  return (
    <div className="space-y-4">
      <div className="space-y-3 lg:hidden">
        <p className="text-sm text-metal-300">{meta.descricao}</p>
        <div className="flex flex-wrap items-center gap-2">
          <Tag variant="primary" size="sm">
            {modulosSystemDesign[meta.modulo]}
          </Tag>
          <Tag variant="info" size="sm">
            {niveisSystemDesign[meta.nivel]}
          </Tag>
          <Tag variant="outline" size="sm" icon={<Clock className="h-3 w-3" aria-hidden="true" />}>
            <span className="tabular-nums">{minutos} min</span>
          </Tag>
        </div>
        {meta.antes && (
          <p className="text-xs text-metal-400">
            Ajuda ter lido:{' '}
            {meta.antes.map((anterior, posicao) => (
              <span key={anterior}>
                {posicao > 0 && ', '}
                <Link to={`/system-design/${anterior}`} className="text-steel-blue-light hover:underline">
                  {topicosSystemDesign[anterior].titulo}
                </Link>
              </span>
            ))}
          </p>
        )}
      </div>

      <p className="font-mono text-xs text-metal-400">
        PASSO {indice + 1} / {total}
      </p>

      {indice === 0 && (
        <div className="space-y-2 rounded-lg border border-metal-700 bg-metal-950/40 p-3">
          <span className="inline-block rounded-full bg-amber-accent/15 px-2 py-0.5 font-mono text-[11px] uppercase text-amber-accent">
            Problema
          </span>
          <div className="space-y-2 text-sm leading-relaxed text-metal-300">
            <Gancho />
          </div>
        </div>
      )}

      <h2 className="text-xl font-semibold leading-snug">{passo.titulo}</h2>
      <p className="text-sm leading-relaxed text-metal-300">{passo.texto}</p>

      {mudancas.length > 0 && (
        <div>
          <p className="mb-1 font-mono text-[11px] uppercase text-metal-400">O que mudou</p>
          <ul className="space-y-1 font-mono text-xs text-emerald-accent">
            {mudancas.map((mudanca) => (
              <li key={mudanca.rotulo}>
                {mudanca.sinal} {mudanca.rotulo}
              </li>
            ))}
          </ul>
        </div>
      )}

      {passo.metricas && (
        <div className="lg:hidden">
          <p className="mb-1 font-mono text-[11px] uppercase text-metal-400">Métricas</p>
          <MetricasCena metricas={passo.metricas} />
        </div>
      )}

      <div>
        <p className="mb-2 font-mono text-[11px] uppercase text-metal-400">Você vai aprender</p>
        <Objetivos objetivos={objetivos} totalPassos={total} />
      </div>
    </div>
  )
}
