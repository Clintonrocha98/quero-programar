import { useParams, Navigate } from 'react-router-dom'
import { isTechnology, technologies } from '@/data/technologies'
import { getTechnologyIcon } from '@/components/technology-icon'
import { SectionCatalog } from '@/components/section-catalog'
import { sectionsByTechnology } from '@/features/technologies/data/technologies-sections'

export default function TechnologyPage() {
  const id = useParams().name?.toLowerCase() ?? ''

  if (!isTechnology(id)) {
    return <Navigate to="/404" replace />
  }

  const technology = technologies[id]

  return (
    <div className="container mx-auto px-4 max-w-4xl py-8">
      <div className="mb-12">
        <div className="flex items-center gap-6 mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-xl shadow-lg shadow-metal-950/20">
            {getTechnologyIcon(id, 'w-12 h-12')}
          </div>
          <div>
            <h1 className="text-4xl font-bold text-metal-100 mb-2">{technology.title}</h1>
            <p className="text-xl text-metal-300">{technology.description}</p>
          </div>
        </div>
      </div>

      <article className="prose prose-invert prose-metal max-w-none">
        <SectionCatalog sections={sectionsByTechnology[id]} />
      </article>
    </div>
  )
}
