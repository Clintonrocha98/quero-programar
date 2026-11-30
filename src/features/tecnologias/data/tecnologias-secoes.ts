import type { IdTecnologia } from '@/data/tecnologias'
import type { Secao } from '@/types/conteudo'
import { secoesCss } from './tecnologias-css'
import { secoesGo } from './tecnologias-go'
import { secoesHtml } from './tecnologias-html'
import { secoesJava } from './tecnologias-java'
import { secoesJavascript } from './tecnologias-javascript'
import { secoesPhp } from './tecnologias-php'
import { secoesPython } from './tecnologias-python'
import { secoesTypescript } from './tecnologias-typescript'
import { secoesWeb } from './tecnologias-web'

export const secoesPorTecnologia: Record<IdTecnologia, Secao[]> = {
  javascript: secoesJavascript,
  html: secoesHtml,
  css: secoesCss,
  go: secoesGo,
  java: secoesJava,
  php: secoesPhp,
  python: secoesPython,
  typescript: secoesTypescript,
  web: secoesWeb,
}
