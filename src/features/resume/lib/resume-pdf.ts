import { pdf } from '@react-pdf/renderer'
import { createElement } from 'react'
import { ResumePdfDocument } from '@/features/resume/components/pdf/resume-pdf-document'
import { slugify } from '@/features/resume/lib/resume-format'
import type { ResumeData, OptionalSection } from '@/features/resume/types/resume'

export async function downloadResumePdf(
  data: ResumeData,
  activeOptionalSections: Record<OptionalSection, boolean>,
): Promise<void> {
  const documentElement = createElement(ResumePdfDocument, {
    data,
    activeOptionalSections,
  }) as Parameters<typeof pdf>[0]
  const blob = await pdf(documentElement).toBlob()
  const url = URL.createObjectURL(blob)
  const slug = slugify(data.header.fullName) || 'sem-nome'

  const link = document.createElement('a')
  link.href = url
  link.download = `curriculo-${slug}.pdf`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  URL.revokeObjectURL(url)
}
