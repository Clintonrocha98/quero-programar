import { CodeBlock } from '@/components/code-block'
import { cn } from '@/lib/utils'
import { useLinguagemCodigo } from '@/features/system-design/hooks/use-linguagem-codigo'
import type { ExemploCodigo, LinguagemCodigo } from '@/features/system-design/types/system-design'

const rotulos: Record<LinguagemCodigo, string> = {
  pseudocodigo: 'Pseudocódigo',
  typescript: 'TypeScript',
  php: 'PHP',
  python: 'Python',
}

const ordem: LinguagemCodigo[] = ['pseudocodigo', 'typescript', 'php', 'python']

interface CodigoEmAbasProps {
  exemplo: ExemploCodigo
}

export function CodigoEmAbas({ exemplo }: CodigoEmAbasProps) {
  const { linguagem, escolher } = useLinguagemCodigo()
  const disponiveis = ordem.filter((opcao) => exemplo[opcao] !== undefined)
  const ativa = exemplo[linguagem] === undefined ? 'pseudocodigo' : linguagem

  return (
    <div>
      <div role="tablist" aria-label="Linguagem do exemplo" className="flex flex-wrap gap-1">
        {disponiveis.map((opcao) => (
          <button
            key={opcao}
            type="button"
            role="tab"
            aria-selected={opcao === ativa}
            onClick={() => escolher(opcao)}
            className={cn(
              'rounded-t-md border border-b-0 px-3 py-1.5 text-sm transition-colors',
              opcao === ativa
                ? 'border-metal-700 bg-metal-850 text-metal-100'
                : 'border-transparent text-metal-400 hover:text-metal-200',
            )}
          >
            {rotulos[opcao]}
          </button>
        ))}
      </div>
      <CodeBlock
        role="tabpanel"
        code={exemplo[ativa] ?? exemplo.pseudocodigo}
        language={ativa}
        showLineNumbers={false}
        className="block rounded-tl-none"
      />
    </div>
  )
}
