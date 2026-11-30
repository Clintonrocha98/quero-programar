import { useParams, Navigate } from 'react-router-dom'
import { categorias4Noobs, ehCategoria4Noobs } from '@/data/4noobs'
import { CatalogoSecoes } from '@/components/catalogo-secoes'
import { secoesPorCategoria4Noobs } from '@/features/4noobs/data/4noobs-secoes'

export default function FourNoobsCategoryPage() {
  const id = useParams<{ categoryId: string }>().categoryId?.toLowerCase() ?? ''

  if (!ehCategoria4Noobs(id)) {
    return <Navigate to="/he4rt/4noobs" replace />
  }

  const categoria = categorias4Noobs[id]

  return (
    <div className="space-y-8">
      <div className="space-y-4 border-b border-metal-800 pb-8">
        <h1 className="text-4xl font-bold tracking-tight text-metal-100 flex items-center gap-3">
          {categoria.titulo}
        </h1>
        <p className="text-lg text-metal-300 max-w-3xl leading-relaxed">
          {categoria.descricao}
        </p>
      </div>

      <div className="prose prose-invert prose-metal max-w-none hover:prose-a:text-steel-blue-light/80">
        <CatalogoSecoes secoes={secoesPorCategoria4Noobs[id]} />
      </div>
    </div>
  )
}
