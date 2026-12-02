import type { SlugTopicoSystemDesign } from '@/data/system-design'
import type { ConteudoTopico } from '@/features/system-design/types/system-design'
import {
  RequisicaoCodigo,
  RequisicaoMundoReal,
  RequisicaoTradeOffs,
} from '@/features/system-design/components/paginas/system-design-como-uma-requisicao-viaja'
import {
  LatenciaCodigo,
  LatenciaMundoReal,
  LatenciaTradeOffs,
} from '@/features/system-design/components/paginas/system-design-latencia-e-throughput'
import {
  SincronoCodigo,
  SincronoMundoReal,
  SincronoTradeOffs,
} from '@/features/system-design/components/paginas/system-design-sincrono'
import {
  AssincronoCodigo,
  AssincronoMundoReal,
  AssincronoTradeOffs,
} from '@/features/system-design/components/paginas/system-design-assincrono'
import { dadosRequisicao } from '@/features/system-design/data/system-design-como-uma-requisicao-viaja'
import { dadosLatencia } from '@/features/system-design/data/system-design-latencia-e-throughput'
import { dadosSincrono } from '@/features/system-design/data/system-design-sincrono'
import { dadosAssincrono } from '@/features/system-design/data/system-design-assincrono'

export const conteudosSystemDesign: Record<SlugTopicoSystemDesign, ConteudoTopico> = {
  'como-uma-requisicao-viaja': {
    ...dadosRequisicao,
    Codigo: RequisicaoCodigo,
    MundoReal: RequisicaoMundoReal,
    TradeOffs: RequisicaoTradeOffs,
  },
  'latencia-e-throughput': {
    ...dadosLatencia,
    Codigo: LatenciaCodigo,
    MundoReal: LatenciaMundoReal,
    TradeOffs: LatenciaTradeOffs,
  },
  sincrono: {
    ...dadosSincrono,
    Codigo: SincronoCodigo,
    MundoReal: SincronoMundoReal,
    TradeOffs: SincronoTradeOffs,
  },
  assincrono: {
    ...dadosAssincrono,
    Codigo: AssincronoCodigo,
    MundoReal: AssincronoMundoReal,
    TradeOffs: AssincronoTradeOffs,
  },
}
