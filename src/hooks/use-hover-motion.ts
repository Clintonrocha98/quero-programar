import type { PointerEvent } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'

interface HoverMotion {
  target?: string
  hover?: gsap.TweenVars
  press?: gsap.TweenVars
  duration?: number
}

type MotionState = 'hover' | 'press' | 'rest'

const restValue = (property: string) => (property.startsWith('scale') ? 1 : 0)
const restOf = (vars: gsap.TweenVars = {}) =>
  Object.fromEntries(Object.keys(vars).map((property) => [property, restValue(property)]))

function varsFor(motion: HoverMotion, state: MotionState): gsap.TweenVars {
  const rest = { ...restOf(motion.hover), ...restOf(motion.press) }
  if (state === 'hover') return { ...rest, ...motion.hover }
  if (state === 'press') return { ...rest, ...motion.press }
  return rest
}

export function useHoverMotion(motions: HoverMotion[]) {
  const { contextSafe } = useGSAP()

  const animate = contextSafe((trigger: HTMLElement, state: MotionState) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    for (const motion of motions) {
      const targets = motion.target ? trigger.querySelectorAll(motion.target) : trigger
      gsap.to(targets, {
        ...varsFor(motion, state),
        duration: motion.duration ?? 0.2,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  })

  return {
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === 'mouse') animate(event.currentTarget, 'hover')
    },
    onPointerLeave: (event: PointerEvent<HTMLElement>) => animate(event.currentTarget, 'rest'),
    onPointerDown: (event: PointerEvent<HTMLElement>) => animate(event.currentTarget, 'press'),
    onPointerUp: (event: PointerEvent<HTMLElement>) =>
      animate(event.currentTarget, event.pointerType === 'mouse' ? 'hover' : 'rest'),
  }
}
