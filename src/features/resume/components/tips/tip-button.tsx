import { useCallback, useEffect, useRef, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { TIPS, type TipKind } from '@/features/resume/data/resume-tips'
import { CopyPromptButton } from '@/features/resume/components/tips/copy-prompt-button'

export interface TipButtonProps {
  kind: TipKind
}

export function TipButton({ kind }: TipButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const tip = TIPS[kind]

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return

    function onClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        close()
      }
    }

    function onKeyPress(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        close()
      }
    }

    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onKeyPress)

    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onKeyPress)
    }
  }, [open, close])

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`Dica de preenchimento: ${tip.title}`}
        className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-50 px-1.5 py-0.5 font-sans text-[11px] text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700"
      >
        <Sparkles className="h-3 w-3" />
        Dica com IA
      </button>

      {open && (
        <div className="absolute right-0 z-20 mt-1 w-[min(20rem,calc(100vw-2rem))] rounded-md border border-neutral-200 bg-white p-3 font-sans text-neutral-800 shadow-lg">
          <p className="mb-2 text-xs font-semibold text-neutral-900">{tip.title}</p>

          <ul className="mb-3 space-y-1 text-[11px] text-neutral-600">
            {tip.rules.map((rule) => (
              <li key={rule} className="flex gap-1.5">
                <span aria-hidden="true">•</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>

          <div className="mb-3 max-h-32 overflow-y-auto rounded border border-neutral-200 bg-neutral-50 p-2 text-[11px] leading-relaxed text-neutral-700 whitespace-pre-wrap">
            {tip.prompt}
          </div>

          <CopyPromptButton
            text={tip.prompt}
            className="w-full justify-center rounded border border-neutral-300 bg-neutral-900 px-2 py-1.5 text-[11px] font-medium text-white hover:bg-neutral-800"
          />
        </div>
      )}
    </div>
  )
}
