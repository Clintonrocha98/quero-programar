import { useSyncExternalStore } from 'react'
import { assinarTopicosLidos, lerTopicosLidos } from '@/features/system-design/lib/system-design-progresso'

export function useTopicosLidos() {
  return useSyncExternalStore(assinarTopicosLidos, lerTopicosLidos)
}
