import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { Tag, type TagProps } from '@/components/ui/tag'
import { modulosSystemDesign, niveisSystemDesign, topicosSystemDesign } from '@/data/system-design'
import type { SlugTopicoSystemDesign } from '@/data/system-design'
import { BalaoDoPasso } from '@/features/system-design/components/balao-do-passo'
import { MetricasCena } from '@/features/system-design/components/metricas-cena'
import { Objetivos } from '@/features/system-design/components/objetivos'
import { ResumoDoPasso } from '@/features/system-design/components/resumo-do-passo'
import { usePassoCena } from '@/features/system-design/hooks/use-passo-cena'
import { mudancasDoPasso } from '@/features/system-design/lib/system-design-cena'
import type { ConteudoTopico, TipoPasso } from '@/features/system-design/types/system-design'

const seloDoTipo: Record<TipoPasso, { rotulo: string; variante: TagProps['variant'] }> = {
  contexto: { rotulo: 'Contexto', variante: 'default' },
  tecnica: { rotulo: 'Técnica', variante: 'info' },
  problema: { rotulo: 'Problema', variante: 'error' },
  solucao: { rotulo: 'Solução', variante: 'success' },
  resumo: { rotulo: 'Resumo', variante: 'primary' },
}

interface AbaPassoProps {
  slug: SlugTopicoSystemDesign
  conteudo: ConteudoTopico
}

export function AbaPasso({ slug, conteudo }: AbaPassoProps) {
  const { cena, objetivos, minutos } = conteudo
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

      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-xs text-metal-400">
          PASSO {indice + 1} / {total}
        </p>
        <Tag variant={seloDoTipo[passo.tipo].variante} size="sm" className="font-mono uppercase">
          {seloDoTipo[passo.tipo].rotulo}
        </Tag>
      </div>

      <h2 className="text-xl font-semibold leading-snug">{passo.titulo}</h2>
      <p className="text-sm leading-relaxed text-metal-300">{passo.texto}</p>

      {passo.tipo === 'resumo' ? (
        <ResumoDoPasso slug={slug} passo={passo} />
      ) : (
        passo.balao && <BalaoDoPasso balao={passo.balao} />
      )}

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

      <Objetivos objetivos={objetivos} totalPassos={total} className="lg:hidden" />
    </div>
  )
}
