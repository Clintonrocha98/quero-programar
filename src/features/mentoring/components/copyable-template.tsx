import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Copy } from 'lucide-react'
import { ToggleIcon } from '@/components/ui/toggle-icon'
import { cn } from '@/lib/utils'
import { useClipboard } from '@/hooks/use-clipboard'
import type { MessageTemplate } from '@/features/mentoring/data/mentoring-templates'
import { HighlightedField } from './highlighted-field'
import { roleStyle } from './role'

function TextWithFields({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g)

  return (
    <>
      {parts.map((part, index) =>
        /^\[[^\]]+\]$/.test(part) ? (
          <HighlightedField key={index}>{part}</HighlightedField>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  )
}

interface CopyableTemplateProps {
  template: MessageTemplate
  initiallyOpen?: boolean
  hidden?: boolean
}

export function CopyableTemplate({ template, initiallyOpen = false, hidden = false }: CopyableTemplateProps) {
  const { copied, error, copy } = useClipboard()
  const [open, setOpen] = useState(initiallyOpen)
  const [previousInitiallyOpen, setPreviousInitiallyOpen] = useState(initiallyOpen)
  const [clipped, setClipped] = useState(false)
  const textRef = useRef<HTMLPreElement>(null)
  const role = roleStyle[template.sender]
  const textId = `${template.id}-texto`

  if (initiallyOpen !== previousInitiallyOpen) {
    setPreviousInitiallyOpen(initiallyOpen)
    if (initiallyOpen) {
      setOpen(true)
    }
  }

  const showToggle = clipped || open
  const showGradient = clipped && !open

  useEffect(() => {
    const element = textRef.current

    if (!element || open) {
      return
    }

    const measure = () => setClipped(element.scrollHeight > element.clientHeight + 1)
    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [open])

  return (
    <article
      id={template.id}
      hidden={hidden}
      className="scroll-mt-24 rounded-lg border border-metal-700 bg-metal-900/60"
      aria-labelledby={`${template.id}-titulo`}
    >
      <header className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2">
          <h4 id={`${template.id}-titulo`} className="text-base font-semibold text-metal-100">
            {template.title}
          </h4>
          <p className="text-sm text-metal-300">
            <span className="font-medium text-metal-200">Quando usar:</span> {template.when}
          </p>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium',
              role.background,
              role.text,
            )}
          >
            <span aria-hidden="true" className={cn('h-2 w-2 rounded-full', role.point)} />
            {role.label}
          </span>
        </div>
        <button
          type="button"
          onClick={() => void copy(template.text)}
          aria-label={`Copiar modelo: ${template.title}`}
          className="inline-flex w-fit flex-shrink-0 items-center gap-2 rounded-lg bg-steel-blue px-3 py-1.5 text-sm font-semibold text-metal-100 transition-colors hover:bg-steel-blue-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent"
        >
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          <span aria-live="polite">{copied ? 'Copiado!' : error ? 'Não foi possível copiar' : 'Copiar'}</span>
        </button>
      </header>

      <div
        className={cn(
          'relative mx-4 mb-4 rounded-2xl rounded-tl-sm border border-l-2 border-metal-700/60 bg-metal-950/60 p-4',
          role.leftBorder,
        )}
      >
        <pre
          id={textId}
          ref={textRef}
          className={cn(
            'm-0 whitespace-pre-wrap break-words bg-transparent p-0 font-sans text-sm leading-relaxed text-metal-200',
            !open && 'line-clamp-6',
          )}
        >
          <TextWithFields text={template.text} />
        </pre>
        {showGradient && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 rounded-b-2xl bg-gradient-to-t from-metal-950 via-metal-950/70"
          />
        )}
      </div>

      {showToggle && (
        <div className="px-4 pb-4">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={textId}
            onClick={() => setOpen((previous) => !previous)}
            className="inline-flex items-center gap-1 rounded text-sm font-medium text-steel-blue-light transition-colors hover:text-cyan-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-blue-light"
          >
            <ToggleIcon icon={ChevronDown} open={open} degrees={180} className="h-4 w-4" />
            {open ? 'Mostrar menos' : 'Ver mensagem inteira'}
          </button>
        </div>
      )}
    </article>
  )
}
