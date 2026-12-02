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
      // The revert on unmount (and the StrictMode revert) gives the element back its natural style.
      // The next mount applies the state again without animation.
      return () => {
        firstRun.current = true
      }
    },
    { scope, dependencies },
  )
}
