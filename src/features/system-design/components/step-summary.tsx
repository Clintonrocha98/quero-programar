import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { systemDesignTopics } from '@/data/system-design'
import type { SystemDesignTopicSlug } from '@/data/system-design'
import { nextTopic } from '@/features/system-design/lib/system-design-catalog'
import type {
  ChecklistBlock,
  ComparisonBlock,
  SummaryBlock,
  StepOfKind,
} from '@/features/system-design/types/system-design'

function Checklist({ block }: { block: ChecklistBlock }) {
  return (
    <ul className="space-y-2">
      {block.points.map((point) => (
        <li key={point} className="flex gap-2 text-sm leading-relaxed text-metal-300">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-accent" aria-hidden="true" />
          {point}
        </li>
      ))}
    </ul>
  )
}

function Comparison({ block }: { block: ComparisonBlock }) {
  return (
    <div className="space-y-2">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-metal-700 font-mono text-[11px] uppercase text-metal-400">
              <td className="py-1.5 pr-2" />
              {block.columns.map((column) => (
                <th key={column} scope="col" className="py-1.5 pr-2 font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((line) => (
              <tr key={line.label} className="border-b border-metal-800 align-top">
                <th scope="row" className="py-1.5 pr-2 font-normal text-metal-400">
                  {line.label}
                </th>
                {line.values.map((value, column) => (
                  <td key={column} className="py-1.5 pr-2 text-metal-200">
                    {value}
                    {line.note && column === line.values.length - 1 && <sup>{line.note}</sup>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.notes && (
        <ol className="space-y-1 text-xs text-metal-400">
          {block.notes.map((note, position) => (
            <li key={note}>
              <sup>{position + 1}</sup> {note}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

function Block({ block }: { block: SummaryBlock }) {
  return block.shape === 'checklist' ? <Checklist block={block} /> : <Comparison block={block} />
}

interface StepSummaryProps {
  slug: SystemDesignTopicSlug
  step: StepOfKind<'summary'>
}

export function StepSummary({ slug, step }: StepSummaryProps) {
  const next = nextTopic(slug)

  return (
    <>
      {step.blocks?.map((block, position) => (
        <Block key={position} block={block} />
      ))}
      {step.upNext && next && (
        <aside className="flex gap-3 rounded-lg border border-metal-700 bg-metal-950/40 p-3">
          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-metal-300" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase text-metal-400">A seguir</p>
            <p className="text-sm leading-relaxed text-metal-300">
              <Link to={`/system-design/${next}`} className="font-semibold text-steel-blue-light hover:underline">
                {systemDesignTopics[next].title}
              </Link>
              : {step.upNext}
            </p>
          </div>
        </aside>
      )}
    </>
  )
}
