import { InlinePhone } from '@/features/resume/components/inline/inline-phone'
import { InlineText } from '@/features/resume/components/inline/inline-text'
import { useResume } from '@/features/resume/hooks/use-resume'

export function HeaderSection() {
  const { state, dispatch, warnings } = useResume()
  const { header } = state.data
  const emailWarning = warnings.some((warning) => warning.field === 'header.email')

  return (
    <div className="space-y-1 text-center">
      <InlineText
        value={header.fullName}
        onChange={(value) => dispatch({ type: 'updateHeader', field: 'fullName', value })}
        label="Nome completo"
        placeholder="Nome completo"
        className="w-full text-center text-xl font-bold uppercase tracking-wide"
      />

      <div className="flex flex-wrap items-baseline justify-center gap-x-1 text-sm">
        <InlineText
          value={header.email}
          onChange={(value) => dispatch({ type: 'updateHeader', field: 'email', value })}
          label="E-mail"
          placeholder="email@exemplo.com"
          autoResize
          warning={emailWarning}
        />
        <span className="text-neutral-400">|</span>
        <InlinePhone
          value={header.phone}
          onChange={(value) => dispatch({ type: 'updateHeader', field: 'phone', value })}
          label="Telefone"
          placeholder="(00) 00000-0000"
          autoResize
        />
      </div>

      <div className="flex flex-wrap items-baseline justify-center gap-x-1 text-sm">
        <span>LinkedIn:</span>
        <InlineText
          value={header.linkedinUrl}
          onChange={(value) => dispatch({ type: 'updateHeader', field: 'linkedinUrl', value })}
          label="LinkedIn"
          placeholder="linkedin.com/in/seu-usuario"
          autoResize
        />
        <span className="text-neutral-400">|</span>
        <span>Github:</span>
        <InlineText
          value={header.githubUrl}
          onChange={(value) => dispatch({ type: 'updateHeader', field: 'githubUrl', value })}
          label="Github"
          placeholder="github.com/seu-usuario"
          autoResize
        />
      </div>
    </div>
  )
}
