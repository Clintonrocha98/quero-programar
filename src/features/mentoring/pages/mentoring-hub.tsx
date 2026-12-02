import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, GraduationCap, Handshake, MessageSquareText, Sparkles, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { MentoringCycle } from '@/features/mentoring/components/mentoring-cycle'
import { StepAhead } from '@/features/mentoring/components/step-ahead'
import { roleStyle } from '@/features/mentoring/components/role'
import type { Role } from '@/features/mentoring/data/mentoring-guides'
import { cn } from '@/lib/utils'
import { FadeUp } from '@/components/ui/fade-up'
import { useHoverMotion } from '@/hooks/use-hover-motion'

const selfAssessmentCriteria = [
  { id: 'stage', label: 'Você já passou pela etapa que a outra pessoa vive agora.' },
  { id: 'mistakes', label: 'Você consegue contar o que deu errado com você, não só o que deu certo.' },
  { id: 'dont-know', label: 'Você topa dizer "não sei" e buscar a resposta junto.' },
  { id: 'time', label: 'Você tem um tempo livre de vez em quando (ex.: 30 min a 1h).' },
]

interface TrackCard {
  href: string
  title: string
  description: string
  Icon: LucideIcon
}

interface RoleTrackCard extends TrackCard {
  role: Role
  topBorder: string
}

const tracks: RoleTrackCard[] = [
  {
    href: '/mentoria/como-mentorar',
    title: 'Quero mentorar',
    description: 'Como oferecer ajuda, conduzir as conversas e cuidar do seu tempo, a partir do que você já viveu.',
    Icon: Users,
    role: 'mentor',
    topBorder: 'border-t-steel-blue-light hover:border-t-steel-blue-light',
  },
  {
    href: '/mentoria/como-ser-mentorado',
    title: 'Quero ser mentorado',
    description: 'Como encontrar alguém, pedir uma conversa e chegar a cada sessão com uma pauta clara.',
    Icon: GraduationCap,
    role: 'mentee',
    topBorder: 'border-t-cyan-accent hover:border-t-cyan-accent',
  },
]

const tools: TrackCard[] = [
  {
    href: '/mentoria/roteiro',
    title: 'Roteiro da sessão',
    description: 'Um passo a passo de 30 ou 60 minutos com perguntas-guia.',
    Icon: Clock,
  },
  {
    href: '/mentoria/modelos',
    title: 'Modelos de mensagem',
    description: 'Mensagens prontas para pedir, combinar, recusar e encerrar.',
    Icon: MessageSquareText,
  },
]

export default function MentoringHubPage() {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({})
  const trackMotion = useHoverMotion([
    { target: '[data-hover-icon]', hover: { scale: 1.05 }, duration: 0.3 },
    { target: '[data-hover-arrow]', hover: { x: 4 }, duration: 0.15 },
  ])

  const checkedCount = selfAssessmentCriteria.filter((criterion) => checkedIds[criterion.id]).length
  const readyToMentor = checkedCount === selfAssessmentCriteria.length

  const toggleCriterion = (id: string) => {
    setCheckedIds((previous) => ({ ...previous, [id]: !previous[id] }))
  }

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-metal-100 flex items-center gap-3">
          <Handshake className="w-10 h-10 text-steel-blue-light" aria-hidden="true" />
          Mentoria
        </h1>
        <p className="text-xl font-medium text-metal-100 max-w-3xl leading-relaxed">
          Você não precisa ser sênior para mentorar. Basta já ter passado pela etapa que outra pessoa vive agora.
        </p>
        <p className="text-lg text-metal-300 max-w-3xl leading-relaxed">
          A permissão para mentorar é por tema, não por cargo. Ninguém está pronto para tudo, mas você já está pronto
          para alguém.
        </p>
      </div>

      <section aria-labelledby="step-ahead-title">
        <Card>
          <div className="p-6 sm:p-8 space-y-6">
            <h2 id="step-ahead-title" className="text-xl font-bold text-metal-100 m-0">
              De quem já passou para quem está passando
            </h2>
            <StepAhead perspective="neutral" layout="side-by-side" className="my-0" />
          </div>
        </Card>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tracks.map(({ href, title, description, Icon, role, topBorder }) => (
          <Card
            key={href}
            className={cn(
              'h-full border-t-2 hover:border-metal-500 hover:shadow-lg hover:shadow-metal-900/50 transition-[border-color,box-shadow] duration-300',
              topBorder,
            )}
          >
            <Link to={href} className="flex h-full flex-col p-6 hover:no-underline group" {...trackMotion}>
              <div className="flex items-center gap-4 mb-4">
                <div
                  data-hover-icon
                  className={cn('p-3 rounded-lg shadow-sm', roleStyle[role].text, roleStyle[role].background)}
                >
                  <Icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-metal-100 group-hover:text-steel-blue-light transition-colors m-0">
                  {title}
                </h2>
              </div>
              <p className="flex-1 text-metal-300 group-hover:text-metal-200 transition-colors font-normal">
                {description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-steel-blue-light">
                Começar
                <ArrowRight data-hover-arrow className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </Card>
        ))}
      </div>

      <section aria-labelledby="self-assessment-title">
        <Card>
          <div className="p-6 space-y-4">
            <h2 id="self-assessment-title" className="text-xl font-bold text-metal-100 m-0">
              Você já pode mentorar alguém em um tema se:
            </h2>

            <ul className="space-y-2">
              {selfAssessmentCriteria.map((criterion) => {
                const fieldId = `autoavaliacao-${criterion.id}`
                const checked = !!checkedIds[criterion.id]

                return (
                  <li key={criterion.id}>
                    <label
                      htmlFor={fieldId}
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-metal-800/30',
                        checked && 'bg-metal-800/20',
                      )}
                    >
                      <input
                        id={fieldId}
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCriterion(criterion.id)}
                        className="mt-1 h-5 w-5 flex-shrink-0 cursor-pointer accent-steel-blue"
                      />
                      <span className={cn('transition-colors', checked ? 'text-metal-300' : 'text-metal-100')}>
                        {criterion.label}
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>

            <div aria-hidden="true" className="flex gap-1.5">
              {selfAssessmentCriteria.map((criterion) => (
                <span
                  key={criterion.id}
                  className={cn(
                    'h-1.5 flex-1 rounded-full transition-colors duration-200 motion-reduce:transition-none',
                    checkedIds[criterion.id] ? 'bg-emerald-accent' : 'bg-metal-700',
                  )}
                />
              ))}
            </div>

            <div aria-live="polite">
              {readyToMentor ? (
                <FadeUp className="flex items-start gap-3 rounded-lg border border-emerald-accent/30 bg-emerald-accent/10 p-4">
                  <Sparkles className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-accent" aria-hidden="true" />
                  <p className="text-metal-200">
                    Você já pode ajudar alguém. Que tal começar hoje?{' '}
                    <Link
                      to="/mentoria/modelos#oferta-publica"
                      className="font-semibold text-emerald-accent underline-offset-4 hover:underline"
                    >
                      Use o modelo de oferta pública
                    </Link>{' '}
                    e conte para quem está começando que você está disponível.
                  </p>
                </FadeUp>
              ) : (
                <p className="text-sm text-metal-300">
                  {checkedCount} de {selfAssessmentCriteria.length} marcados
                </p>
              )}
            </div>
          </div>
        </Card>
      </section>

      <MentoringCycle target="templates-page" title="Como funciona uma mentoria" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tools.map(({ href, title, description, Icon }) => (
          <Card key={href} className="h-full hover:border-metal-500 transition-[border-color] duration-300">
            <Link to={href} className="flex h-full items-start gap-3 p-4 hover:no-underline group">
              <div className="text-cyan-accent bg-cyan-accent/10 p-2 rounded-lg">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-metal-100 group-hover:text-steel-blue-light transition-colors m-0">
                  {title}
                </h3>
                <p className="text-sm text-metal-300">{description}</p>
              </div>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  )
}
