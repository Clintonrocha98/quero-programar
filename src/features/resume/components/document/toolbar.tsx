import { Download, Loader2, RotateCcw, TriangleAlert } from 'lucide-react'
import { useState } from 'react'
import { useResume } from '@/features/resume/hooks/use-resume'

export function ResumeToolbar() {
  const { state, dispatch, warnings, draftSaved } = useResume()
  const [generating, setGenerating] = useState(false)
  const [pdfError, setPdfError] = useState(false)

  async function handleDownloadPdf() {
    setPdfError(false)
    setGenerating(true)

    try {
      const { downloadResumePdf } = await import('@/features/resume/lib/resume-pdf')
      await downloadResumePdf(state.data, state.activeOptionalSections)
    } catch {
      setPdfError(true)
    } finally {
      setGenerating(false)
    }
  }

  function handleRestoreSample() {
    const confirmed = window.confirm('Restaurar o currículo modelo? Suas alterações atuais serão substituídas.')
    if (confirmed) {
      dispatch({ type: 'restoreSample' })
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        disabled={generating}
        onClick={() => void handleDownloadPdf()}
        className="inline-flex items-center gap-2 rounded-md border border-steel-blue/30 bg-steel-blue/20 px-4 py-2 text-sm font-medium text-steel-blue-light transition-colors hover:bg-steel-blue/30 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {generating ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Gerando…
          </>
        ) : (
          <>
            <Download className="w-4 h-4" />
            Baixar PDF
          </>
        )}
      </button>

      {pdfError ? <span className="text-xs text-rose-400">Não foi possível gerar o PDF. Tente novamente.</span> : null}

      <button
        type="button"
        onClick={handleRestoreSample}
        className="inline-flex items-center gap-2 rounded-md border border-metal-700 bg-metal-800/50 px-4 py-2 text-sm font-medium text-metal-200 transition-colors hover:bg-metal-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <RotateCcw className="w-4 h-4" />
        Restaurar modelo
      </button>

      {warnings.length > 0 ? (
        <span
          className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-400"
          title={warnings.map((warning) => warning.message).join('\n')}
        >
          <TriangleAlert className="w-3.5 h-3.5" />
          {warnings.length === 1 ? '1 aviso' : `${warnings.length} avisos`}
        </span>
      ) : null}

      <span className={`ml-auto text-xs ${draftSaved ? 'text-metal-400' : 'text-amber-400'}`}>
        {draftSaved
          ? 'Rascunho salvo automaticamente neste navegador'
          : 'Não foi possível salvar o rascunho neste navegador'}
      </span>
    </div>
  )
}
