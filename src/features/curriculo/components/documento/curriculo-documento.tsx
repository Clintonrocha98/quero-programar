import { SecaoExperiencias } from '@/features/curriculo/components/documento/secao-experiencias'
import { SecaoHardSkills } from '@/features/curriculo/components/documento/secao-hard-skills'
import { SecaoHeader } from '@/features/curriculo/components/documento/secao-header'
import { SecaoProjetos } from '@/features/curriculo/components/documento/secao-projetos'
import { SecaoResumo } from '@/features/curriculo/components/documento/secao-resumo'
import { SecoesOpcionais } from '@/features/curriculo/components/documento/secoes-opcionais'

export function CurriculoDocumento() {
  return (
    <div className="space-y-6">
      <SecaoHeader />
      <SecaoResumo />
      <SecaoExperiencias />
      <SecaoHardSkills />
      <SecaoProjetos />
      <SecoesOpcionais />
    </div>
  )
}
