import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { topicosSystemDesign } from '@/data/system-design'
import type { SlugTopicoSystemDesign } from '@/data/system-design'
import { proximoTopico } from '@/features/system-design/lib/system-design-catalogo'
import type {
  BlocoChecklist,
  BlocoComparacao,
  BlocoResumo,
  PassoDoTipo,
} from '@/features/system-design/types/system-design'

function Checklist({ bloco }: { bloco: BlocoChecklist }) {
  return (
    <ul className="space-y-2">
      {bloco.pontos.map((ponto) => (
        <li key={ponto} className="flex gap-2 text-sm leading-relaxed text-metal-300">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-accent" aria-hidden="true" />
          {ponto}
        </li>
      ))}
    </ul>
  )
}

function Comparacao({ bloco }: { bloco: BlocoComparacao }) {
  return (
    <div className="space-y-2">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-metal-700 font-mono text-[11px] uppercase text-metal-400">
              <td className="py-1.5 pr-2" />
              {bloco.colunas.map((coluna) => (
                <th key={coluna} scope="col" className="py-1.5 pr-2 font-medium">
                  {coluna}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bloco.linhas.map((linha) => (
              <tr key={linha.rotulo} className="border-b border-metal-800 align-top">
                <th scope="row" className="py-1.5 pr-2 font-normal text-metal-400">
                  {linha.rotulo}
                </th>
                {linha.valores.map((valor, coluna) => (
                  <td key={coluna} className="py-1.5 pr-2 text-metal-200">
                    {valor}
                    {linha.nota && coluna === linha.valores.length - 1 && <sup>{linha.nota}</sup>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {bloco.notas && (
        <ol className="space-y-1 text-xs text-metal-400">
          {bloco.notas.map((nota, posicao) => (
            <li key={nota}>
              <sup>{posicao + 1}</sup> {nota}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

function Bloco({ bloco }: { bloco: BlocoResumo }) {
  return bloco.forma === 'checklist' ? <Checklist bloco={bloco} /> : <Comparacao bloco={bloco} />
}

interface ResumoDoPassoProps {
  slug: SlugTopicoSystemDesign
  passo: PassoDoTipo<'resumo'>
}

export function ResumoDoPasso({ slug, passo }: ResumoDoPassoProps) {
  const proximo = proximoTopico(slug)

  return (
    <>
      {passo.blocos?.map((bloco, posicao) => (
        <Bloco key={posicao} bloco={bloco} />
      ))}
      {passo.aSeguir && proximo && (
        <aside className="flex gap-3 rounded-lg border border-metal-700 bg-metal-950/40 p-3">
          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-metal-300" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase text-metal-400">A seguir</p>
            <p className="text-sm leading-relaxed text-metal-300">
              <Link to={`/system-design/${proximo}`} className="font-semibold text-steel-blue-light hover:underline">
                {topicosSystemDesign[proximo].titulo}
              </Link>
              : {passo.aSeguir}
            </p>
          </div>
        </aside>
      )}
    </>
  )
}
