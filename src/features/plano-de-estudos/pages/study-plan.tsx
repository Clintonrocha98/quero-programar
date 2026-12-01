import { PlanoDeEstudosConteudo } from '@/features/plano-de-estudos/components/plano-de-estudos-conteudo'

export default function StudyPlanPage() {
  return (
    <div className="container min-h-screen mx-auto px-4 max-w-4xl py-10">
      <header className="mb-12 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-metal-100 bg-gradient-to-r from-steel-blue-light to-cyan-accent bg-clip-text text-transparent inline-block">
          Plano de Estudos
        </h1>
        <p className="text-lg text-metal-300 max-w-2xl mx-auto leading-relaxed">
          Um guia do que estudar antes de começar a programar.
        </p>
      </header>

      <article className="prose prose-invert prose-metal max-w-none prose-headings:text-metal-100 prose-p:text-metal-300 prose-strong:text-steel-blue-light">
        <PlanoDeEstudosConteudo />
      </article>
    </div>
  )
}
