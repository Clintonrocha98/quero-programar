import { LIMITS } from '@/features/resume/lib/resume-constants'
import type { ValidationWarning, ResumeData } from '@/features/resume/types/resume'

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateResume(data: ResumeData): ValidationWarning[] {
  const warnings: ValidationWarning[] = []

  const email = data.header.email.trim()
  if (email !== '' && !REGEX_EMAIL.test(email)) {
    warnings.push({ field: 'header.email', message: 'E-mail parece inválido' })
  }

  const summaryText = data.summary.summaryText.trim()
  if (
    summaryText !== '' &&
    (summaryText.length < LIMITS.summaryTextMin || summaryText.length > LIMITS.summaryTextMax)
  ) {
    warnings.push({
      field: 'summary.summaryText',
      message: `O resumo deve ter entre ${LIMITS.summaryTextMin} e ${LIMITS.summaryTextMax} caracteres`,
    })
  }

  const currentExperiences = data.experiences.filter((experience) => experience.current)
  if (currentExperiences.length > 1) {
    warnings.push({
      field: 'experiences.current',
      message: 'Apenas uma experiência pode estar marcada como atual',
    })
  }

  data.experiences.forEach((experience) => {
    if (experience.endDate && experience.startDate && experience.endDate < experience.startDate) {
      warnings.push({
        field: `experiences.${experience.id}.endDate`,
        message: 'Data de término anterior à de início',
      })
    }

    if (!experience.current && !experience.endDate && experience.startDate) {
      warnings.push({
        field: `experiences.${experience.id}.endDate`,
        message: 'Experiência sem data de término',
      })
    }

    experience.blocks.forEach((block, index) => {
      if (block.context.length > LIMITS.contextMax) {
        warnings.push({
          field: `experiences.${experience.id}.blocks.${index}.context`,
          message: `O contexto deve ter no máximo ${LIMITS.contextMax} caracteres`,
        })
      }

      const filledAchievements = block.achievements.filter((achievement) => achievement.trim() !== '')

      if (
        filledAchievements.length > 0 &&
        (filledAchievements.length < LIMITS.achievementsMin || filledAchievements.length > LIMITS.achievementsMax)
      ) {
        warnings.push({
          field: `experiences.${experience.id}.blocks.${index}.achievements`,
          message: `Cada bloco deve ter entre ${LIMITS.achievementsMin} e ${LIMITS.achievementsMax} realizações`,
        })
      }

      block.achievements.forEach((achievement, achievementIndex) => {
        if (achievement.length > LIMITS.achievementMax) {
          warnings.push({
            field: `experiences.${experience.id}.blocks.${index}.achievements.${achievementIndex}`,
            message: `Cada realização deve ter no máximo ${LIMITS.achievementMax} caracteres`,
          })
        }
      })
    })
  })

  data.projects.forEach((project) => {
    if (project.description.length > LIMITS.projectDescriptionMax) {
      warnings.push({
        field: `projects.${project.id}.description`,
        message: `A descrição deve ter no máximo ${LIMITS.projectDescriptionMax} caracteres`,
      })
    }

    const filledHighlights = project.highlights.filter((highlight) => highlight.trim() !== '')

    if (
      filledHighlights.length > 0 &&
      (filledHighlights.length < LIMITS.highlightsMin || filledHighlights.length > LIMITS.highlightsMax)
    ) {
      warnings.push({
        field: `projects.${project.id}.highlights`,
        message: `Cada projeto deve ter entre ${LIMITS.highlightsMin} e ${LIMITS.highlightsMax} destaques`,
      })
    }
  })

  return warnings
}
