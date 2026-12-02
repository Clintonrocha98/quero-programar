import { normalizeUrl } from '@/features/resume/lib/resume-format'
import type {
  ResumeData,
  ResumeHeader,
  Experience,
  Education,
  Project,
  OptionalSection,
} from '@/features/resume/types/resume'

/** Changes YYYY-MM to MM/YYYY, so that applicant tracking systems can read it. */
export function formatMonthYear(data: string | null): string {
  if (!data) return ''

  const [year, month] = data.split('-')
  const monthNumber = Number(month)

  if (!year || !Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12) return ''

  return `${String(monthNumber).padStart(2, '0')}/${year}`
}

export function renderedName(header: ResumeHeader): string {
  return header.fullName.toUpperCase()
}

export function contactLine(header: ResumeHeader): string {
  return [header.email, header.phone].filter((value) => value.trim() !== '').join(' | ')
}

export function headerLinks(header: ResumeHeader): { label: string; url: string }[] {
  const links: { label: string; url: string }[] = []

  if (header.linkedinUrl.trim() !== '') {
    links.push({ label: 'LinkedIn', url: normalizeUrl(header.linkedinUrl) })
  }

  if (header.githubUrl.trim() !== '') {
    links.push({ label: 'Github', url: normalizeUrl(header.githubUrl) })
  }

  return links
}

export function employmentSuffix(exp: Experience): string {
  if (!exp.employmentType || exp.employmentType === 'CLT') return ''

  return ` (${exp.employmentType})`
}

export function experiencePeriod(exp: Experience): string {
  const start = formatMonthYear(exp.startDate)
  const end = exp.current ? 'Atual' : formatMonthYear(exp.endDate)

  if (!start) return end
  if (!end) return start

  return `${start} - ${end}`
}

export function experienceTitle(exp: Experience): string {
  const roleWithEmployment = `${exp.jobTitle.trim()}${employmentSuffix(exp)}`.trim()

  const parts = [exp.company.trim(), roleWithEmployment, experiencePeriod(exp)].filter((part) => part !== '')

  return parts.join(' - ')
}

export function technologiesLine(exp: Experience): string {
  if (exp.technologies.length === 0) return ''

  return `Tecnologias: ${exp.technologies.join(', ')}.`
}

export function hardSkillsLine(skills: string[]): string {
  if (skills.length === 0) return ''

  return `${skills.join(', ')}.`
}

export function projectTitle(project: Project): { text: string; link: string | null } {
  return {
    text: `${project.name} - ${project.scope}`,
    link: project.link.trim() === '' ? null : normalizeUrl(project.link),
  }
}

export function stackLine(project: Project): string {
  return project.stack.join(' - ')
}

export function sortExperiences(exps: Experience[]): Experience[] {
  return [...exps].sort((a, b) => {
    if (!a.startDate && !b.startDate) return 0
    if (!a.startDate) return 1
    if (!b.startDate) return -1

    if (a.startDate === b.startDate) {
      if (a.current === b.current) return 0
      return a.current ? -1 : 1
    }

    return a.startDate > b.startDate ? -1 : 1
  })
}

export function experienceHasContent(exp: Experience): boolean {
  return exp.company.trim() !== '' && exp.jobTitle.trim() !== ''
}

export function visibleBlocks(exp: Experience): { context: string; achievements: string[] }[] {
  return exp.blocks
    .map((block) => ({
      context: block.context,
      achievements: block.achievements.filter((achievement) => achievement.trim() !== ''),
    }))
    .filter((block) => block.context.trim() !== '' || block.achievements.length > 0)
}

export function formatEducationPeriod(f: Education): string {
  const start = formatMonthYear(f.startDate)
  const end = f.inProgress ? 'Em andamento' : formatMonthYear(f.endDate)

  if (!start) return end
  if (!end) return start

  return `${start} - ${end}`
}

type PdfVisibleSections = Record<
  'summary' | 'experiences' | 'hardSkills' | 'projects' | 'education' | 'certifications' | 'languages',
  boolean
>

export function pdfVisibleSections(
  data: ResumeData,
  activeOptionalSections: Record<OptionalSection, boolean>,
): PdfVisibleSections {
  return {
    summary: data.summary.summaryText.trim() !== '',
    experiences: data.experiences.some(experienceHasContent),
    hardSkills: data.hardSkills.length > 0,
    projects: data.projects.some((project) => project.name.trim() !== ''),
    education:
      activeOptionalSections.education &&
      data.optionalSections.education.some((item) => item.institution.trim() !== ''),
    certifications:
      activeOptionalSections.certifications &&
      data.optionalSections.certifications.some((item) => item.name.trim() !== ''),
    languages:
      activeOptionalSections.languages && data.optionalSections.languages.some((item) => item.language.trim() !== ''),
  }
}
