import { Plus } from 'lucide-react'
import { InlinePeriod } from '@/features/resume/components/inline/inline-period'
import { InlineSelect } from '@/features/resume/components/inline/inline-select'
import { InlineText } from '@/features/resume/components/inline/inline-text'
import { ItemControls } from '@/features/resume/components/inline/item-controls'
import { useResume } from '@/features/resume/hooks/use-resume'
import { EDUCATION_LEVELS, LANGUAGE_LEVELS } from '@/features/resume/lib/resume-constants'
import { formatEducationPeriod } from '@/features/resume/lib/resume-render'
import type { Certification, Education, Language } from '@/features/resume/types/resume'
import { useHoverMotion } from '@/hooks/use-hover-motion'

const TITLE_CLASSES =
  'text-[0.95em] font-bold uppercase tracking-wide border-b border-neutral-300 pb-1 mb-3 text-neutral-900'

const CONTROL_CLASSES = 'absolute right-0 top-0 rounded bg-white/90 opacity-0'

const ADD_BUTTON_CLASSES =
  'mt-3 inline-flex items-center gap-1 font-sans text-xs text-neutral-400 hover:text-neutral-700'

function EducationLine({ item }: { item: Education }) {
  const revealControls = useHoverMotion([{ target: '[data-reveal]', hover: { opacity: 1 }, rest: { opacity: 0 } }], {
    focusWithin: true,
    anyPointer: true,
  })
  const { dispatch } = useResume()

  return (
    <div className="group/opc relative" {...revealControls}>
      <ItemControls
        onRemove={() => dispatch({ type: 'removeOptionalItem', section: 'education', id: item.id })}
        itemLabel="formação"
        className={CONTROL_CLASSES}
      />
      <div className="flex flex-wrap items-baseline gap-x-1 text-sm">
        <InlineText
          value={item.institution}
          onChange={(value) =>
            dispatch({
              type: 'updateOptionalItem',
              section: 'education',
              id: item.id,
              patch: { institution: value },
            })
          }
          label="Instituição"
          placeholder="Instituição"
          autoResize
          className="font-bold"
        />
        <span className="text-neutral-400">-</span>
        <InlineText
          value={item.course}
          onChange={(value) =>
            dispatch({
              type: 'updateOptionalItem',
              section: 'education',
              id: item.id,
              patch: { course: value },
            })
          }
          label="Curso"
          placeholder="Curso"
          autoResize
        />
        <InlineSelect
          value={item.level}
          options={EDUCATION_LEVELS}
          onChange={(value) => {
            if (value === '') return
            dispatch({
              type: 'updateOptionalItem',
              section: 'education',
              id: item.id,
              patch: { level: value },
            })
          }}
          label="Nível de formação"
          className="text-xs text-neutral-500"
        />
        <span className="text-neutral-400">-</span>
        <InlinePeriod
          startDate={item.startDate}
          endDate={item.endDate}
          current={item.inProgress}
          onChange={({ startDate, endDate, current }) =>
            dispatch({
              type: 'updateOptionalItem',
              section: 'education',
              id: item.id,
              patch: { startDate, endDate, inProgress: current },
            })
          }
          currentLabel="Em andamento"
          shownText={formatEducationPeriod(item)}
        />
      </div>
    </div>
  )
}

function CertificationLine({ item }: { item: Certification }) {
  const revealControls = useHoverMotion([{ target: '[data-reveal]', hover: { opacity: 1 }, rest: { opacity: 0 } }], {
    focusWithin: true,
    anyPointer: true,
  })
  const { dispatch } = useResume()

  return (
    <div className="group/opc relative" {...revealControls}>
      <ItemControls
        onRemove={() => dispatch({ type: 'removeOptionalItem', section: 'certifications', id: item.id })}
        itemLabel="certificação"
        className={CONTROL_CLASSES}
      />
      <div className="flex flex-wrap items-baseline gap-x-1 text-sm">
        <InlineText
          value={item.name}
          onChange={(value) =>
            dispatch({
              type: 'updateOptionalItem',
              section: 'certifications',
              id: item.id,
              patch: { name: value },
            })
          }
          label="Certificação"
          placeholder="Certificação"
          autoResize
          className="font-bold"
        />
        <span className="text-neutral-400">-</span>
        <InlineText
          value={item.issuer}
          onChange={(value) =>
            dispatch({
              type: 'updateOptionalItem',
              section: 'certifications',
              id: item.id,
              patch: { issuer: value },
            })
          }
          label="Emissor"
          placeholder="Emissor"
          autoResize
        />
        <span className="text-neutral-400">-</span>
        <InlineText
          value={item.year}
          onChange={(value) =>
            dispatch({
              type: 'updateOptionalItem',
              section: 'certifications',
              id: item.id,
              patch: { year: value },
            })
          }
          label="Ano"
          placeholder="Ano"
          autoResize
        />
        <span className="text-neutral-400">-</span>
        <InlineText
          value={item.credentialUrl}
          onChange={(value) =>
            dispatch({
              type: 'updateOptionalItem',
              section: 'certifications',
              id: item.id,
              patch: { credentialUrl: value },
            })
          }
          label="URL da credencial"
          placeholder="URL da credencial"
          autoResize
          className="text-xs text-neutral-500"
        />
      </div>
    </div>
  )
}

function LanguageLine({ item }: { item: Language }) {
  const revealControls = useHoverMotion([{ target: '[data-reveal]', hover: { opacity: 1 }, rest: { opacity: 0 } }], {
    focusWithin: true,
    anyPointer: true,
  })
  const { dispatch } = useResume()

  return (
    <div className="group/opc relative" {...revealControls}>
      <ItemControls
        onRemove={() => dispatch({ type: 'removeOptionalItem', section: 'languages', id: item.id })}
        itemLabel="language"
        className={CONTROL_CLASSES}
      />
      <div className="flex flex-wrap items-baseline gap-x-1 text-sm">
        <InlineText
          value={item.language}
          onChange={(value) =>
            dispatch({
              type: 'updateOptionalItem',
              section: 'languages',
              id: item.id,
              patch: { language: value },
            })
          }
          label="Idioma"
          placeholder="Idioma"
          autoResize
          className="font-bold"
        />
        <span className="text-neutral-400">-</span>
        <InlineSelect
          value={item.level}
          options={LANGUAGE_LEVELS}
          onChange={(value) => {
            if (value === '') return
            dispatch({
              type: 'updateOptionalItem',
              section: 'languages',
              id: item.id,
              patch: { level: value },
            })
          }}
          label="Nível de idioma"
        />
      </div>
    </div>
  )
}

export function OptionalSections() {
  const { state, dispatch } = useResume()
  const { activeOptionalSections, data } = state

  return (
    <>
      {activeOptionalSections.education && (
        <section>
          <h2 className={TITLE_CLASSES}>Formação</h2>
          <div className="space-y-3">
            {data.optionalSections.education.map((item) => (
              <EducationLine key={item.id} item={item} />
            ))}
          </div>
          <button
            type="button"
            onClick={() => dispatch({ type: 'addOptionalItem', section: 'education' })}
            className={ADD_BUTTON_CLASSES}
          >
            <Plus className="h-3 w-3" />
            adicionar formação
          </button>
        </section>
      )}

      {activeOptionalSections.certifications && (
        <section>
          <h2 className={TITLE_CLASSES}>Certificações</h2>
          <div className="space-y-3">
            {data.optionalSections.certifications.map((item) => (
              <CertificationLine key={item.id} item={item} />
            ))}
          </div>
          <button
            type="button"
            onClick={() => dispatch({ type: 'addOptionalItem', section: 'certifications' })}
            className={ADD_BUTTON_CLASSES}
          >
            <Plus className="h-3 w-3" />
            adicionar certificação
          </button>
        </section>
      )}

      {activeOptionalSections.languages && (
        <section>
          <h2 className={TITLE_CLASSES}>Idiomas</h2>
          <div className="space-y-3">
            {data.optionalSections.languages.map((item) => (
              <LanguageLine key={item.id} item={item} />
            ))}
          </div>
          <button
            type="button"
            onClick={() => dispatch({ type: 'addOptionalItem', section: 'languages' })}
            className={ADD_BUTTON_CLASSES}
          >
            <Plus className="h-3 w-3" />
            adicionar idioma
          </button>
        </section>
      )}

      <div className="flex flex-wrap gap-x-6 gap-y-2 rounded border border-dashed border-neutral-300 bg-neutral-50 p-3 font-sans text-xs text-neutral-600">
        <span className="font-medium">Seções opcionais:</span>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={activeOptionalSections.education}
            onChange={() => dispatch({ type: 'toggleOptionalSection', section: 'education' })}
          />
          Formação
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={activeOptionalSections.certifications}
            onChange={() => dispatch({ type: 'toggleOptionalSection', section: 'certifications' })}
          />
          Certificações
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={activeOptionalSections.languages}
            onChange={() => dispatch({ type: 'toggleOptionalSection', section: 'languages' })}
          />
          Idiomas
        </label>
      </div>
    </>
  )
}
