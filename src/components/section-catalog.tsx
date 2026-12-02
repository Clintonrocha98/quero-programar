import { Callout } from '@/components/callout'
import { ContentSection } from '@/components/content-section'
import { ResourceCard } from '@/components/resource-card'
import { ResourceGroup } from '@/components/resource-group'
import type { Secao } from '@/types/conteudo'

export function CatalogoSecoes({ secoes }: { secoes: Secao[] }) {
  return secoes.map((secao) => (
    <ContentSection key={secao.titulo} title={secao.titulo} level={secao.nivel}>
      {secao.intro && <p>{secao.intro}</p>}
      {secao.blocos.map((bloco, indice) =>
        'dica' in bloco ? (
          <Callout key={indice} type={bloco.dica}>
            <p>{bloco.texto}</p>
          </Callout>
        ) : (
          <ResourceGroup key={indice}>
            {bloco.recursos.map((uso) => {
              const props = typeof uso === 'string' ? { recurso: uso } : uso
              return <ResourceCard key={props.recurso} {...props} />
            })}
          </ResourceGroup>
        ),
      )}
    </ContentSection>
  ))
}
