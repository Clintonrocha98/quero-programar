import type { IdCategoria4Noobs } from '@/data/4noobs'
import type { Section } from '@/types/content'
import { secoesBancoDeDados } from './4noobs-banco-de-dados'
import { secoesCertificacoes } from './4noobs-certificacoes'
import { secoesDesign } from './4noobs-design'
import { secoesDiversos } from './4noobs-diversos'
import { secoesFerramentas } from './4noobs-ferramentas'
import { secoesFrameworks } from './4noobs-frameworks'
import { secoesLinguagens } from './4noobs-linguagens'
import { secoesParadigmas } from './4noobs-paradigmas'
import { secoesSistemasOperacionais } from './4noobs-sistemas-operacionais'

export const secoesPorCategoria4Noobs: Record<IdCategoria4Noobs, Section[]> = {
  linguagens: secoesLinguagens,
  frameworks: secoesFrameworks,
  ferramentas: secoesFerramentas,
  'banco-de-dados': secoesBancoDeDados,
  'sistemas-operacionais': secoesSistemasOperacionais,
  design: secoesDesign,
  paradigmas: secoesParadigmas,
  diversos: secoesDiversos,
  certificacoes: secoesCertificacoes,
}
