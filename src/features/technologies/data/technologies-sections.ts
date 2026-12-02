import type { TechnologyId } from '@/data/technologies'
import type { Section } from '@/types/content'
import { cssSections } from './technologies-css'
import { goSections } from './technologies-go'
import { htmlSections } from './technologies-html'
import { javaSections } from './technologies-java'
import { javascriptSections } from './technologies-javascript'
import { phpSections } from './technologies-php'
import { pythonSections } from './technologies-python'
import { typescriptSections } from './technologies-typescript'
import { webSections } from './technologies-web'

export const sectionsByTechnology: Record<TechnologyId, Section[]> = {
  javascript: javascriptSections,
  html: htmlSections,
  css: cssSections,
  go: goSections,
  java: javaSections,
  php: phpSections,
  python: pythonSections,
  typescript: typescriptSections,
  web: webSections,
}
