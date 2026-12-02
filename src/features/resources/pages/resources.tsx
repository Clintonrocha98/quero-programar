import { SectionCatalog } from '@/components/section-catalog'
import { resourceSections } from '@/features/resources/data/resources-sections'

export default function ResourcesPage() {
  return (
    <div className="container mx-auto px-4 max-w-4xl">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Recursos</h1>
        <p className="text-metal-300 max-w-2xl">
          Ferramentas, plataformas e recursos diversos para complementar seus estudos.
        </p>
      </header>

      <article className="prose prose-slate max-w-none">
        <SectionCatalog sections={resourceSections} />
      </article>
    </div>
  )
}
