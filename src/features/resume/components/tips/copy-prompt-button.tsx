import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useClipboard } from '@/hooks/use-clipboard'

export interface CopyPromptButtonProps {
  text: string
  className?: string
  label?: string
}

export function CopyPromptButton({ text, className, label = 'Copiar prompt' }: CopyPromptButtonProps) {
  const { copied, error, copy } = useClipboard()

  const shownLabel = copied ? 'Copiado' : error ? 'Não foi possível copiar' : label

  return (
    <button
      type="button"
      onClick={() => void copy(text)}
      aria-label={shownLabel}
      className={cn('inline-flex items-center gap-1.5 transition-colors', className)}
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {shownLabel}
    </button>
  )
}
