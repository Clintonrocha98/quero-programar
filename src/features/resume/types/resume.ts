export type EmploymentType = 'CLT' | 'PJ' | 'Estágio' | 'Autônomo' | 'Freelance'
export type ProjectScope = 'Back-end' | 'Front-end' | 'Fullstack' | 'Mobile' | 'CLI'
export type EducationLevel = 'Técnico' | 'Graduação' | 'Pós'
export type LanguageLevel = 'Básico' | 'Intermediário' | 'Avançado' | 'Fluente' | 'Nativo'

export interface ResumeHeader {
  fullName: string
  email: string
  phone: string
  linkedinUrl: string
  githubUrl: string
}

export interface ResumeSummary {
  summaryText: string
}

export interface ExperienceBlock {
  context: string
  achievements: string[]
}

export interface Experience {
  id: string
  company: string
  jobTitle: string
  employmentType: EmploymentType | null
  startDate: string | null
  endDate: string | null
  current: boolean
  technologies: string[]
  blocks: ExperienceBlock[]
}

export interface Project {
  id: string
  name: string
  scope: ProjectScope
  link: string
  stack: string[]
  description: string
  highlights: string[]
}

export interface Education {
  id: string
  institution: string
  course: string
  level: EducationLevel
  startDate: string | null
  endDate: string | null
  inProgress: boolean
}

export interface Certification {
  id: string
  name: string
  issuer: string
  year: string
  credentialUrl: string
}

export interface Language {
  id: string
  language: string
  level: LanguageLevel
}

export interface ResumeOptionalSections {
  education: Education[]
  certifications: Certification[]
  languages: Language[]
}

export interface ResumeData {
  header: ResumeHeader
  summary: ResumeSummary
  experiences: Experience[]
  hardSkills: string[]
  projects: Project[]
  optionalSections: ResumeOptionalSections
}

export type OptionalSection = keyof ResumeOptionalSections

export interface ResumeBuilderState {
  data: ResumeData
  activeOptionalSections: Record<OptionalSection, boolean>
}

export interface ValidationWarning {
  field: string
  message: string
}
