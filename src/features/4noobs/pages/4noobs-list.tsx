import { BookOpen } from 'lucide-react'
import TechnologyCard from '@/components/technology-card'
import { fourNoobsCategories } from '@/data/4noobs'

export default function FourNoobsPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-metal-100 flex items-center gap-3">
          <BookOpen className="w-10 h-10 text-steel-blue-light" />
          4Noobs
        </h1>
        <p className="text-lg text-metal-300 max-w-3xl leading-relaxed">
          Repositórios criados pela comunidade He4rt Developers para ajudar iniciantes a entenderem linguagens de
          programação, frameworks e ferramentas essenciais para o mercado de trabalho.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(fourNoobsCategories).map(([id, category]) => (
          <TechnologyCard
            key={id}
            language={{
              id,
              name: category.title,
              description: category.description,
              color: category.color,
              url: `/he4rt/4noobs/${id}`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
