import { cn } from '@/lib/utils'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from '@/components/brand-icons'
import { Tag } from '@/components/ui/tag'
import { useHoverMotion } from '@/hooks/use-hover-motion'
import { resources } from '@/data/resources'
import type { Resource, MaterialKind, ResourceUsage } from '@/types/content'

const typeVariants: Record<MaterialKind, 'primary' | 'success' | 'warning' | 'error' | 'info' | 'default'> = {
  curso: 'primary',
  leitura: 'success',
  documentacao: 'info',
  repositorio: 'default',
  artigo: 'warning',
  quiz: 'error',
  ferramenta: 'info',
  desafio: 'warning',
  tutorial: 'primary',
  perfil: 'default',
  exercicio: 'default',
  modelo: 'default',
  roadmap: 'default',
  youtube: 'default',
  recursos: 'default',
}

export function ResourceCard({ resource, title, why }: ResourceUsage) {
  const { url, kind, author, ...defaults }: Resource = resources[resource]
  const revealIcon = useHoverMotion([{ target: '[data-reveal]', hover: { opacity: 1 }, rest: { opacity: 0.5 } }])

  return (
    <div
      {...revealIcon}
      className={cn(
        'group relative overflow-hidden rounded-lg flex flex-col',
        'bg-gradient-to-b from-metal-850 to-metal-900',
        'border border-metal-700',
        'p-4 h-full',
        'transition-[border-color,box-shadow] duration-300',
        'hover:border-metal-600 hover:shadow-lg hover:shadow-metal-950/50',
        'before:absolute before:inset-0 before:bg-gradient-to-br before:from-metal-100/[0.02] before:to-transparent before:pointer-events-none',
      )}
    >
      <div className="relative flex items-start gap-3 flex-none">
        <div className="flex flex-1 justify-between w-full">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center gap-2',
              'font-semibold text-metal-200',
              'transition-colors duration-200',
              'hover:text-steel-blue-light',
            )}
          >
            {title ?? defaults.title}
            <ExternalLink data-reveal className="h-4 w-4 opacity-50" />
          </a>
          <Tag variant={typeVariants[kind]} size="sm" className="ml-3">
            {kind}
          </Tag>
        </div>
      </div>

      <div className="relative mt-3 text-sm leading-relaxed text-metal-400 flex-1">
        <p>{why ?? defaults.why}</p>
      </div>

      {author && (
        <div className="relative mt-4 pt-4 border-t border-metal-700/50 flex items-center gap-2 text-xs text-metal-400">
          <GithubIcon className="w-4 h-4 text-metal-500" />
          <span>
            Criado por <span className="text-metal-300 font-medium">{author}</span>
          </span>
        </div>
      )}
    </div>
  )
}
