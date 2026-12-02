import { Callout } from '@/components/callout'
import { ContentSection } from '@/components/content-section'
import { ResourceCard } from '@/components/resource-card'
import { ResourceGroup } from '@/components/resource-group'
import type { Section } from '@/types/content'

export function SectionCatalog({ sections }: { sections: Section[] }) {
  return sections.map((section) => (
    <ContentSection key={section.title} title={section.title} level={section.level}>
      {section.intro && <p>{section.intro}</p>}
      {section.blocks.map((block, index) =>
        'tip' in block ? (
          <Callout key={index} type={block.tip}>
            <p>{block.text}</p>
          </Callout>
        ) : (
          <ResourceGroup key={index}>
            {block.resources.map((usage) => {
              const props = typeof usage === 'string' ? { resource: usage } : usage
              return <ResourceCard key={props.resource} {...props} />
            })}
          </ResourceGroup>
        ),
      )}
    </ContentSection>
  ))
}
