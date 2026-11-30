import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useHoverMotion } from '@/hooks/use-hover-motion'
import { Breadcrumb } from '@/components/ui/breadcrumb'
import { ehPaginaMentoria, paginasMentoria } from '@/features/mentoria/data/mentoria-paginas'
import NotFound from '@/components/not-found'

export default function MentoriaPagina() {
  const { pagina = '' } = useParams()
  const { hash } = useLocation()
  const id = pagina.toLowerCase()
  const movimentoLink = useHoverMotion([{ target: '[data-hover-arrow]', hover: { x: 4 }, duration: 0.15 }])

  useEffect(() => {
    const alvo = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null

    if (alvo) {
      alvo.scrollIntoView()
      return
    }

    window.scrollTo(0, 0)
  }, [pagina, hash])

  if (!ehPaginaMentoria(id)) {
    return <NotFound />
  }

  const { Conteudo, titulo, descricao } = paginasMentoria[id]
  const outrasPaginas = Object.entries(paginasMentoria).filter(([outroId]) => outroId !== id)

  return (
    <div className="space-y-10">
      <Breadcrumb items={[{ label: 'Mentoria', href: '/mentoria' }, { label: titulo }]} />

      <header className="space-y-4">
        <h1 className="text-3xl md:text-5xl font-bold text-metal-100 bg-gradient-to-r from-steel-blue-light to-cyan-accent bg-clip-text text-transparent inline-block">
          {titulo}
        </h1>
        <p className="text-lg text-metal-300 max-w-2xl leading-relaxed">{descricao}</p>
      </header>

      <article className="mentoria-artigo prose prose-invert prose-metal max-w-none prose-headings:text-metal-100 prose-p:text-metal-300 prose-strong:text-steel-blue-light">
        <Conteudo />
      </article>

      <nav aria-labelledby="mentoria-continue" className="border-t border-metal-800 pt-8">
        <h2 id="mentoria-continue" className="text-lg font-semibold text-metal-100 mb-4">
          Continue pela seção
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {outrasPaginas.map(([outroId, item]) => (
            <li key={outroId}>
              <Link
                to={`/mentoria/${outroId}`}
                className="group flex h-full flex-col gap-1 rounded-lg border border-metal-700 bg-metal-900/50 p-4 transition-colors hover:border-metal-500 hover:no-underline"
                {...movimentoLink}
              >
                <span className="inline-flex items-center gap-1 font-semibold text-metal-100 group-hover:text-steel-blue-light transition-colors">
                  {item.titulo}
                  <ArrowRight data-hover-arrow className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm text-metal-300">{item.descricao}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
