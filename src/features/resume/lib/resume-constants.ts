import type {
  ExperienceBlock,
  Certification,
  ProjectScope,
  Experience,
  Education,
  Language,
  EducationLevel,
  LanguageLevel,
  Project,
  EmploymentType,
} from '@/features/resume/types/resume'

export const MONTHS_PT = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

export const EMPLOYMENT_TYPES: EmploymentType[] = ['CLT', 'PJ', 'Estágio', 'Autônomo', 'Freelance']

export const PROJECT_SCOPES: ProjectScope[] = ['Back-end', 'Front-end', 'Fullstack', 'Mobile', 'CLI']

export const EDUCATION_LEVELS: EducationLevel[] = ['Técnico', 'Graduação', 'Pós']

export const LANGUAGE_LEVELS: LanguageLevel[] = ['Básico', 'Intermediário', 'Avançado', 'Fluente', 'Nativo']

export const MIN_YEAR = 1980

export const LIMITS = {
  summaryTextMin: 400,
  summaryTextMax: 900,
  contextMax: 500,
  achievementMax: 220,
  projectDescriptionMax: 300,
  achievementsMin: 3,
  achievementsMax: 7,
  highlightsMin: 2,
  highlightsMax: 6,
} as const

export function newBlock(): ExperienceBlock {
  return { context: '', achievements: [''] }
}

export function newExperience(): Experience {
  return {
    id: crypto.randomUUID(),
    company: '',
    jobTitle: '',
    employmentType: null,
    startDate: null,
    endDate: null,
    current: false,
    technologies: [],
    blocks: [newBlock()],
  }
}

export function newProject(): Project {
  return {
    id: crypto.randomUUID(),
    name: '',
    scope: 'Back-end',
    link: '',
    stack: [],
    description: '',
    highlights: [],
  }
}

export function newEducation(): Education {
  return {
    id: crypto.randomUUID(),
    institution: '',
    course: '',
    level: 'Graduação',
    startDate: null,
    endDate: null,
    inProgress: false,
  }
}

export function newCertification(): Certification {
  return {
    id: crypto.randomUUID(),
    name: '',
    issuer: '',
    year: '',
    credentialUrl: '',
  }
}

export function newLanguage(): Language {
  return {
    id: crypto.randomUUID(),
    language: '',
    level: 'Básico',
  }
}
