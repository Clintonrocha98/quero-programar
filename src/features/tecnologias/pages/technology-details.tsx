import { useParams, Navigate } from "react-router-dom"
import { ehTecnologia, tecnologias } from "@/data/tecnologias"
import { getTechnologyIcon } from "@/components/technology-icon"
import { CatalogoSecoes } from "@/components/catalogo-secoes"
import { secoesPorTecnologia } from "@/features/tecnologias/data/tecnologias-secoes"

export default function TechnologyPage() {
  const id = useParams().nome?.toLowerCase() ?? ""

  if (!ehTecnologia(id)) {
    return <Navigate to="/404" replace />
  }

  const tecnologia = tecnologias[id]

  return (
    <div className="container mx-auto px-4 max-w-4xl py-8">
      <div className="mb-12">
        <div className="flex items-center gap-6 mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-xl shadow-lg shadow-metal-950/20">
            {getTechnologyIcon(id, "w-12 h-12")}
          </div>
          <div>
            <h1 className="text-4xl font-bold text-metal-100 mb-2">{tecnologia.titulo}</h1>
            <p className="text-xl text-metal-300">{tecnologia.descricao}</p>
          </div>
        </div>
      </div>
      
      <article className="prose prose-invert prose-metal max-w-none">
        <CatalogoSecoes secoes={secoesPorTecnologia[id]} />
      </article>
    </div>
  )
}
