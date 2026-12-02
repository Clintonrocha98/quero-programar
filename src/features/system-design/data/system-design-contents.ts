import type { SystemDesignTopicSlug } from '@/data/system-design'
import type { TopicContent } from '@/features/system-design/types/system-design'
import {
  RequestCode,
  RequestRealWorld,
  RequestTradeOffs,
} from '@/features/system-design/components/content/system-design-how-a-request-travels'
import {
  LatencyCode,
  LatencyRealWorld,
  LatencyTradeOffs,
} from '@/features/system-design/components/content/system-design-latency-and-throughput'
import { SyncCode, SyncRealWorld, SyncTradeOffs } from '@/features/system-design/components/content/system-design-sync'
import {
  AsyncCode,
  AsyncRealWorld,
  AsyncTradeOffs,
} from '@/features/system-design/components/content/system-design-async'
import { requestData } from '@/features/system-design/data/system-design-how-a-request-travels'
import { latencyData } from '@/features/system-design/data/system-design-latency-and-throughput'
import { syncData } from '@/features/system-design/data/system-design-sync'
import { asyncData } from '@/features/system-design/data/system-design-async'

export const systemDesignContents: Record<SystemDesignTopicSlug, TopicContent> = {
  'como-uma-requisicao-viaja': {
    ...requestData,
    Code: RequestCode,
    RealWorld: RequestRealWorld,
    TradeOffs: RequestTradeOffs,
  },
  'latencia-e-throughput': {
    ...latencyData,
    Code: LatencyCode,
    RealWorld: LatencyRealWorld,
    TradeOffs: LatencyTradeOffs,
  },
  sincrono: {
    ...syncData,
    Code: SyncCode,
    RealWorld: SyncRealWorld,
    TradeOffs: SyncTradeOffs,
  },
  assincrono: {
    ...asyncData,
    Code: AsyncCode,
    RealWorld: AsyncRealWorld,
    TradeOffs: AsyncTradeOffs,
  },
}
