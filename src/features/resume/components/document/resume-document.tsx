import { ExperiencesSection } from '@/features/resume/components/document/experiences-section'
import { HardSkillsSection } from '@/features/resume/components/document/hard-skills-section'
import { HeaderSection } from '@/features/resume/components/document/header-section'
import { ProjectsSection } from '@/features/resume/components/document/projects-section'
import { SummarySection } from '@/features/resume/components/document/summary-section'
import { OptionalSections } from '@/features/resume/components/document/optional-sections'

export function ResumeDocument() {
  return (
    <div className="space-y-6">
      <HeaderSection />
      <SummarySection />
      <ExperiencesSection />
      <HardSkillsSection />
      <ProjectsSection />
      <OptionalSections />
    </div>
  )
}
