import { CodeBlock } from '@/components/code-block'
import { cn } from '@/lib/utils'
import { useCodeLanguage } from '@/features/system-design/hooks/use-code-language'
import type { CodeExample, CodeLanguage } from '@/features/system-design/types/system-design'

const labels: Record<CodeLanguage, string> = {
  pseudocode: 'Pseudocódigo',
  typescript: 'TypeScript',
  php: 'PHP',
  python: 'Python',
}

const order: CodeLanguage[] = ['pseudocode', 'typescript', 'php', 'python']

interface TabbedCodeProps {
  example: CodeExample
}

export function TabbedCode({ example }: TabbedCodeProps) {
  const { language, choose } = useCodeLanguage()
  const available = order.filter((option) => example[option] !== undefined)
  const active = example[language] === undefined ? 'pseudocode' : language

  return (
    <div>
      <div role="tablist" aria-label="Linguagem do exemplo" className="flex flex-wrap gap-1">
        {available.map((option) => (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={option === active}
            onClick={() => choose(option)}
            className={cn(
              'rounded-t-md border border-b-0 px-3 py-1.5 text-sm transition-colors',
              option === active
                ? 'border-metal-700 bg-metal-850 text-metal-100'
                : 'border-transparent text-metal-400 hover:text-metal-200',
            )}
          >
            {labels[option]}
          </button>
        ))}
      </div>
      <CodeBlock
        role="tabpanel"
        code={example[active] ?? example.pseudocode}
        language={active}
        showLineNumbers={false}
        className="block rounded-tl-none"
      />
    </div>
  )
}
