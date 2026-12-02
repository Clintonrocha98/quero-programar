import { useSyncExternalStore } from 'react'

const WIDE_SCREEN_QUERY = '(min-width: 1024px)'

function subscribe(notify: () => void) {
  const query = window.matchMedia(WIDE_SCREEN_QUERY)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

export function useWideScreen() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(WIDE_SCREEN_QUERY).matches)
}
