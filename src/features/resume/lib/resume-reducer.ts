import {
  newCertification,
  newExperience,
  newEducation,
  newBlock,
  newLanguage,
  newProject,
} from '@/features/resume/lib/resume-constants'
import { sampleState } from '@/features/resume/data/resume-sample'
import type {
  ExperienceBlock,
  Certification,
  ResumeBuilderState,
  ResumeHeader,
  ResumeOptionalSections,
  ResumeSummary,
  Experience,
  Education,
  Language,
  Project,
  OptionalSection,
} from '@/features/resume/types/resume'

export type ResumeAction =
  | { type: 'hydrate'; state: ResumeBuilderState }
  | { type: 'updateHeader'; field: keyof ResumeHeader; value: string }
  | { type: 'updateSummary'; field: keyof ResumeSummary; value: string }
  | { type: 'addExperience' }
  | { type: 'removeExperience'; id: string }
  | {
      type: 'updateExperience'
      id: string
      patch: Partial<Omit<Experience, 'id' | 'blocks'>>
    }
  | { type: 'addBlock'; experienceId: string }
  | { type: 'removeBlock'; experienceId: string; blockIndex: number }
  | {
      type: 'updateBlock'
      experienceId: string
      blockIndex: number
      patch: Partial<ExperienceBlock>
    }
  | { type: 'setHardSkills'; skills: string[] }
  | { type: 'addProject' }
  | { type: 'removeProject'; id: string }
  | { type: 'updateProject'; id: string; patch: Partial<Omit<Project, 'id'>> }
  | { type: 'moveProject'; id: string; direction: 'up' | 'down' }
  | { type: 'toggleOptionalSection'; section: OptionalSection }
  | { type: 'addOptionalItem'; section: OptionalSection }
  | { type: 'removeOptionalItem'; section: OptionalSection; id: string }
  | {
      type: 'updateOptionalItem'
      section: OptionalSection
      id: string
      patch: Partial<Education> | Partial<Certification> | Partial<Language>
    }
  | { type: 'restoreSample' }

function addSectionItem(optionalSections: ResumeOptionalSections, section: OptionalSection): ResumeOptionalSections {
  switch (section) {
    case 'education':
      return { ...optionalSections, education: [...optionalSections.education, newEducation()] }
    case 'certifications':
      return { ...optionalSections, certifications: [...optionalSections.certifications, newCertification()] }
    case 'languages':
      return { ...optionalSections, languages: [...optionalSections.languages, newLanguage()] }
    default:
      throw new Error(`Seção opcional desconhecida: ${String(section)}`)
  }
}

function removeSectionItem(
  optionalSections: ResumeOptionalSections,
  section: OptionalSection,
  id: string,
): ResumeOptionalSections {
  switch (section) {
    case 'education':
      return { ...optionalSections, education: optionalSections.education.filter((item) => item.id !== id) }
    case 'certifications':
      return {
        ...optionalSections,
        certifications: optionalSections.certifications.filter((item) => item.id !== id),
      }
    case 'languages':
      return { ...optionalSections, languages: optionalSections.languages.filter((item) => item.id !== id) }
    default:
      throw new Error(`Seção opcional desconhecida: ${String(section)}`)
  }
}

function updateSectionItem(
  optionalSections: ResumeOptionalSections,
  section: OptionalSection,
  id: string,
  patch: Partial<Education> | Partial<Certification> | Partial<Language>,
): ResumeOptionalSections {
  switch (section) {
    case 'education':
      return {
        ...optionalSections,
        education: optionalSections.education.map((item) =>
          item.id === id ? { ...item, ...(patch as Partial<Education>) } : item,
        ),
      }
    case 'certifications':
      return {
        ...optionalSections,
        certifications: optionalSections.certifications.map((item) =>
          item.id === id ? { ...item, ...(patch as Partial<Certification>) } : item,
        ),
      }
    case 'languages':
      return {
        ...optionalSections,
        languages: optionalSections.languages.map((item) =>
          item.id === id ? { ...item, ...(patch as Partial<Language>) } : item,
        ),
      }
    default:
      throw new Error(`Seção opcional desconhecida: ${String(section)}`)
  }
}

export function resumeReducer(state: ResumeBuilderState, action: ResumeAction): ResumeBuilderState {
  switch (action.type) {
    case 'hydrate':
      return action.state

    case 'updateHeader':
      return {
        ...state,
        data: {
          ...state.data,
          header: { ...state.data.header, [action.field]: action.value },
        },
      }

    case 'updateSummary':
      return {
        ...state,
        data: {
          ...state.data,
          summary: { ...state.data.summary, [action.field]: action.value },
        },
      }

    case 'addExperience':
      return {
        ...state,
        data: {
          ...state.data,
          experiences: [...state.data.experiences, newExperience()],
        },
      }

    case 'removeExperience':
      return {
        ...state,
        data: {
          ...state.data,
          experiences: state.data.experiences.filter((experience) => experience.id !== action.id),
        },
      }

    case 'updateExperience':
      return {
        ...state,
        data: {
          ...state.data,
          experiences: state.data.experiences.map((experience) => {
            if (experience.id !== action.id) return experience

            const patch = action.patch.current === true ? { ...action.patch, endDate: null } : action.patch

            return { ...experience, ...patch }
          }),
        },
      }

    case 'addBlock':
      return {
        ...state,
        data: {
          ...state.data,
          experiences: state.data.experiences.map((experience) =>
            experience.id === action.experienceId
              ? { ...experience, blocks: [...experience.blocks, newBlock()] }
              : experience,
          ),
        },
      }

    case 'removeBlock':
      return {
        ...state,
        data: {
          ...state.data,
          experiences: state.data.experiences.map((experience) =>
            experience.id === action.experienceId
              ? {
                  ...experience,
                  blocks: experience.blocks.filter((_, index) => index !== action.blockIndex),
                }
              : experience,
          ),
        },
      }

    case 'updateBlock':
      return {
        ...state,
        data: {
          ...state.data,
          experiences: state.data.experiences.map((experience) =>
            experience.id === action.experienceId
              ? {
                  ...experience,
                  blocks: experience.blocks.map((block, index) =>
                    index === action.blockIndex ? { ...block, ...action.patch } : block,
                  ),
                }
              : experience,
          ),
        },
      }

    case 'setHardSkills':
      return { ...state, data: { ...state.data, hardSkills: action.skills } }

    case 'addProject':
      return {
        ...state,
        data: { ...state.data, projects: [...state.data.projects, newProject()] },
      }

    case 'removeProject':
      return {
        ...state,
        data: {
          ...state.data,
          projects: state.data.projects.filter((project) => project.id !== action.id),
        },
      }

    case 'updateProject':
      return {
        ...state,
        data: {
          ...state.data,
          projects: state.data.projects.map((project) =>
            project.id === action.id ? { ...project, ...action.patch } : project,
          ),
        },
      }

    case 'moveProject': {
      const index = state.data.projects.findIndex((project) => project.id === action.id)
      if (index === -1) return state

      const targetIndex = action.direction === 'up' ? index - 1 : index + 1
      if (targetIndex < 0 || targetIndex >= state.data.projects.length) return state

      const projects = [...state.data.projects]
      projects.splice(targetIndex, 0, ...projects.splice(index, 1))

      return { ...state, data: { ...state.data, projects } }
    }

    case 'toggleOptionalSection': {
      const activating = !state.activeOptionalSections[action.section]
      const activeOptionalSections = { ...state.activeOptionalSections, [action.section]: activating }
      const emptyList = state.data.optionalSections[action.section].length === 0

      if (!activating || !emptyList) {
        return { ...state, activeOptionalSections }
      }

      return {
        ...state,
        activeOptionalSections,
        data: {
          ...state.data,
          optionalSections: addSectionItem(state.data.optionalSections, action.section),
        },
      }
    }

    case 'addOptionalItem':
      return {
        ...state,
        data: {
          ...state.data,
          optionalSections: addSectionItem(state.data.optionalSections, action.section),
        },
      }

    case 'removeOptionalItem':
      return {
        ...state,
        data: {
          ...state.data,
          optionalSections: removeSectionItem(state.data.optionalSections, action.section, action.id),
        },
      }

    case 'updateOptionalItem':
      return {
        ...state,
        data: {
          ...state.data,
          optionalSections: updateSectionItem(state.data.optionalSections, action.section, action.id, action.patch),
        },
      }

    case 'restoreSample':
      return sampleState()

    default:
      return state
  }
}
