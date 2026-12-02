import { useSyncExternalStore } from 'react'
import { subscribeReadTopics, readTopics } from '@/features/system-design/lib/system-design-progress'

export function useReadTopics() {
  return useSyncExternalStore(subscribeReadTopics, readTopics)
}
