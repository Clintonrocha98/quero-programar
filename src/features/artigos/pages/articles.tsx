import { CatalogoSecoes } from "@/components/catalogo-secoes"
import { secoesArtigos } from "@/features/artigos/data/artigos-secoes"

export default function ArticlesPage() {
  return (
    <div className="container mx-auto px-4 max-w-4xl">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          Artigos e Perfis
        </h1>
        <p className="text-metal-300 max-w-2xl">
          Artigos técnicos e perfis de desenvolvedores para você acompanhar.
        </p>
      </header>

      <article className="prose prose-slate max-w-none">
        <CatalogoSecoes secoes={secoesArtigos} />
      </article>
    </div>
  )
}
