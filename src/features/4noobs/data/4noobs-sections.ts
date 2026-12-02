import type { FourNoobsCategoryId } from '@/data/4noobs'
import type { Section } from '@/types/content'
import { databaseSections } from './4noobs-databases'
import { certificationSections } from './4noobs-certifications'
import { designSections } from './4noobs-design'
import { miscSections } from './4noobs-misc'
import { toolSections } from './4noobs-tools'
import { frameworkSections } from './4noobs-frameworks'
import { languageSections } from './4noobs-languages'
import { paradigmSections } from './4noobs-paradigms'
import { operatingSystemSections } from './4noobs-operating-systems'

export const sectionsByFourNoobsCategory: Record<FourNoobsCategoryId, Section[]> = {
  linguagens: languageSections,
  frameworks: frameworkSections,
  ferramentas: toolSections,
  'banco-de-dados': databaseSections,
  'sistemas-operacionais': operatingSystemSections,
  design: designSections,
  paradigmas: paradigmSections,
  diversos: miscSections,
  certificacoes: certificationSections,
}
