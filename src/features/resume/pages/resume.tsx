import { Breadcrumb } from '@/components/ui/breadcrumb'
import { ResumeDocument } from '@/features/resume/components/document/resume-document'
import { ResumeToolbar } from '@/features/resume/components/document/toolbar'
import { TipsPanel } from '@/features/resume/components/tips/tips-panel'
import { ResumeProvider } from '@/features/resume/contexts/resume-provider'

export default function ResumePage() {
  return (
    <ResumeProvider>
      <div className="space-y-8">
        <Breadcrumb items={[{ label: 'Guia', href: '/guia' }, { label: 'Modelo de Currículo' }]} />

        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-metal-100">Modelo de Currículo</h1>
          <p className="text-lg text-metal-300 max-w-3xl leading-relaxed">
            Edite o modelo direto no documento abaixo, as alterações ficam salvas automaticamente no seu navegador e
            você pode baixar o resultado em PDF.
          </p>
        </div>

        <ResumeToolbar />

        <div className="flex flex-col items-center gap-8 2xl:flex-row 2xl:items-start 2xl:justify-center">
          <div className="min-h-[600px] w-full max-w-[800px] rounded-sm bg-white p-10 font-serif text-neutral-900 shadow-lg sm:p-14">
            <ResumeDocument />
          </div>
          <TipsPanel />
        </div>
      </div>
    </ResumeProvider>
  )
}
