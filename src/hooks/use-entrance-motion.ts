import type { RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'

interface EntranceMotionConfig {
  scope: RefObject<Element | null>
  dependencies?: unknown[]
}

export function useEntranceMotion(animate: () => void, { scope, dependencies = [] }: EntranceMotionConfig) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', animate, scope.current ?? undefined)
      return () => mm.revert()
    },
    { scope, dependencies, revertOnUpdate: true },
  )
}
