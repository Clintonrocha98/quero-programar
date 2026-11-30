import { useRef, type RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import '@/lib/gsap'

interface StateMotionConfig {
  scope: RefObject<Element | null>
  dependencies: unknown[]
}

export function useStateMotion(animate: (instant: boolean) => void, { scope, dependencies }: StateMotionConfig) {
  const firstRun = useRef(true)

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      animate(firstRun.current || reduceMotion)
      firstRun.current = false
      // O revert do unmount (e o do StrictMode) volta o elemento ao estilo natural.
      // A próxima montagem aplica o estado de novo sem animar.
      return () => {
        firstRun.current = true
      }
    },
    { scope, dependencies },
  )
}
