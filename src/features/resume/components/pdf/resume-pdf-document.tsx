import { Document, Font, Link, Page, Text, View } from '@react-pdf/renderer'
import { normalizeUrl } from '@/features/resume/lib/resume-format'
import {
  visibleBlocks,
  experienceHasContent,
  formatEducationPeriod,
  contactLine,
  hardSkillsLine,
  stackLine,
  technologiesLine,
  headerLinks,
  renderedName,
  sortExperiences,
  pdfVisibleSections,
  experienceTitle,
  projectTitle,
} from '@/features/resume/lib/resume-render'
import type { ResumeData, OptionalSection } from '@/features/resume/types/resume'
import { styles } from './resume-pdf-styles'

Font.registerHyphenationCallback((word) => [word])

interface ResumePdfDocumentProps {
  data: ResumeData
  activeOptionalSections: Record<OptionalSection, boolean>
}

function joinParts(parts: string[]): string {
  return parts.filter((part) => part.trim() !== '').join(' - ')
}

export function ResumePdfDocument({ data, activeOptionalSections }: ResumePdfDocumentProps) {
  const sections = pdfVisibleSections(data, activeOptionalSections)
  const links = headerLinks(data.header)
  const contact = contactLine(data.header)
  const name = data.header.fullName.trim()

  return (
    <Document
      title={name === '' ? 'Currículo' : `Currículo - ${name}`}
      author={name}
      subject="Currículo profissional"
      keywords={data.hardSkills.join(', ')}
      language="pt-BR"
    >
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{renderedName(data.header)}</Text>

        {contact !== '' && <Text style={styles.contactLine}>{contact}</Text>}

        {links.length > 0 && (
          <Text style={styles.linksLine}>
            {links.map((link, index) => (
              <Text key={link.label}>
                {index > 0 ? ' | ' : ''}
                {link.label}:{' '}
                <Link src={link.url} style={styles.link}>
                  {link.url}
                </Link>
              </Text>
            ))}
          </Text>
        )}

        {sections.summary && data.summary.summaryText.trim() !== '' && (
          <Text style={styles.summary}>{data.summary.summaryText}</Text>
        )}

        {sections.experiences && (
          <View>
            <Text style={styles.sectionTitle}>EXPERIÊNCIAS PROFISSIONAIS</Text>

            {sortExperiences(data.experiences)
              .filter(experienceHasContent)
              .map((exp) => {
                const technologies = technologiesLine(exp)

                return (
                  <View key={exp.id} minPresenceAhead={40}>
                    <Text style={styles.itemTitle}>{experienceTitle(exp)}</Text>

                    {technologies !== '' && <Text style={styles.technologiesLine}>{technologies}</Text>}

                    {visibleBlocks(exp).map((block, blockIndex) => [
                      block.context.trim() !== '' ? (
                        <Text key={`${exp.id}-contexto-${blockIndex}`} style={styles.paragraph}>
                          {block.context}
                        </Text>
                      ) : null,
                      ...block.achievements.map((achievement, achievementIndex) => (
                        <Text key={`${exp.id}-realizacao-${blockIndex}-${achievementIndex}`} style={styles.bulletText}>
                          {`• ${achievement}`}
                        </Text>
                      )),
                    ])}
                  </View>
                )
              })}
          </View>
        )}

        {sections.hardSkills && (
          <View>
            <Text style={styles.sectionTitle}>HARD SKILLS</Text>

            <Text style={styles.bulletText}>{`• ${hardSkillsLine(data.hardSkills)}`}</Text>
          </View>
        )}

        {sections.projects && (
          <View>
            <Text style={styles.sectionTitle}>PROJETOS</Text>

            {data.projects
              .filter((project) => project.name.trim() !== '')
              .map((project) => {
                const title = projectTitle(project)
                const stack = stackLine(project)
                const description = project.description.trim()

                return (
                  <View key={project.id} minPresenceAhead={40}>
                    <Text style={styles.itemTitle}>
                      {title.text}
                      {title.link !== null && (
                        <>
                          {' - '}
                          <Link src={title.link} style={styles.link}>
                            Link
                          </Link>
                        </>
                      )}
                    </Text>

                    {stack !== '' && <Text style={styles.technologiesLine}>{stack}</Text>}

                    {description !== '' && <Text style={styles.paragraph}>{description}</Text>}

                    {project.highlights
                      .filter((highlight) => highlight.trim() !== '')
                      .map((highlight, highlightIndex) => (
                        <Text key={`${project.id}-destaque-${highlightIndex}`} style={styles.bulletText}>
                          {`• ${highlight}`}
                        </Text>
                      ))}
                  </View>
                )
              })}
          </View>
        )}

        {sections.education && (
          <View>
            <Text style={styles.sectionTitle}>FORMAÇÃO</Text>

            {data.optionalSections.education
              .filter((item) => item.institution.trim() !== '')
              .map((item) => {
                const period = formatEducationPeriod(item)

                return (
                  <View key={item.id} wrap={false}>
                    <Text style={styles.itemTitle}>
                      {joinParts([item.institution, item.course, item.level])}
                      {period !== '' && <Text style={styles.normalText}>{` - ${period}`}</Text>}
                    </Text>
                  </View>
                )
              })}
          </View>
        )}

        {sections.certifications && (
          <View>
            <Text style={styles.sectionTitle}>CERTIFICAÇÕES</Text>

            {data.optionalSections.certifications
              .filter((item) => item.name.trim() !== '')
              .map((item) => {
                const credential = normalizeUrl(item.credentialUrl)

                return (
                  <View key={item.id} wrap={false}>
                    <Text style={styles.itemLine}>
                      {joinParts([item.name, item.issuer, item.year])}
                      {credential !== '' && (
                        <>
                          {' - '}
                          <Link src={credential} style={styles.link}>
                            Credencial
                          </Link>
                        </>
                      )}
                    </Text>
                  </View>
                )
              })}
          </View>
        )}

        {sections.languages && (
          <View>
            <Text style={styles.sectionTitle}>IDIOMAS</Text>

            {data.optionalSections.languages
              .filter((item) => item.language.trim() !== '')
              .map((item) => (
                <Text key={item.id} style={styles.itemLine}>
                  {joinParts([item.language, item.level])}
                </Text>
              ))}
          </View>
        )}
      </Page>
    </Document>
  )
}
