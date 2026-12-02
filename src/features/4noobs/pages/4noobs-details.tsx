import { useParams, Navigate } from 'react-router-dom'
import { fourNoobsCategories, isFourNoobsCategory } from '@/data/4noobs'
import { SectionCatalog } from '@/components/section-catalog'
import { sectionsByFourNoobsCategory } from '@/features/4noobs/data/4noobs-sections'

export default function FourNoobsCategoryPage() {
  const id = useParams<{ categoryId: string }>().categoryId?.toLowerCase() ?? ''

  if (!isFourNoobsCategory(id)) {
    return <Navigate to="/he4rt/4noobs" replace />
  }

  const category = fourNoobsCategories[id]

  return (
    <div className="space-y-8">
      <div className="space-y-4 border-b border-metal-800 pb-8">
        <h1 className="text-4xl font-bold tracking-tight text-metal-100 flex items-center gap-3">{category.title}</h1>
        <p className="text-lg text-metal-300 max-w-3xl leading-relaxed">{category.description}</p>
      </div>

      <div className="prose prose-invert prose-metal max-w-none hover:prose-a:text-steel-blue-light/80">
        <SectionCatalog sections={sectionsByFourNoobsCategory[id]} />
      </div>
    </div>
  )
}
