import type { FocusEvent, PointerEvent } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'

interface HoverMotion {
  target?: string
  hover?: gsap.TweenVars
  press?: gsap.TweenVars
  rest?: gsap.TweenVars
  duration?: number
}

interface HoverMotionOptions {
  focusWithin?: boolean
  anyPointer?: boolean
}

type MotionState = 'hover' | 'press' | 'rest'

const restValue = (property: string) => (property.startsWith('scale') ? 1 : 0)
const restOf = (vars: gsap.TweenVars = {}) =>
  Object.fromEntries(Object.keys(vars).map((property) => [property, restValue(property)]))

function varsFor(motion: HoverMotion, state: MotionState): gsap.TweenVars {
  const rest = { ...restOf(motion.hover), ...restOf(motion.press), ...motion.rest }
  if (state === 'hover') return { ...rest, ...motion.hover }
  if (state === 'press') return { ...rest, ...motion.press }
  return rest
}

export function useHoverMotion(motions: HoverMotion[], { focusWithin = false, anyPointer = false }: HoverMotionOptions = {}) {
  const { contextSafe } = useGSAP()

  const animate = contextSafe((trigger: HTMLElement, state: MotionState) => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    for (const motion of motions) {
      const targets = motion.target ? trigger.querySelectorAll(motion.target) : trigger
      gsap.to(targets, {
        ...varsFor(motion, state),
        duration: reduceMotion ? 0 : (motion.duration ?? 0.2),
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  })

  const acceptsPointer = (event: PointerEvent<HTMLElement>) => anyPointer || event.pointerType === 'mouse'
  const focusInside = (trigger: HTMLElement) => focusWithin && trigger.contains(document.activeElement)

  const handlers = {
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (acceptsPointer(event)) animate(event.currentTarget, 'hover')
    },
    onPointerLeave: (event: PointerEvent<HTMLElement>) => {
      if (!focusInside(event.currentTarget)) animate(event.currentTarget, 'rest')
    },
    onPointerDown: (event: PointerEvent<HTMLElement>) => animate(event.currentTarget, 'press'),
    onPointerUp: (event: PointerEvent<HTMLElement>) =>
      animate(event.currentTarget, acceptsPointer(event) ? 'hover' : 'rest'),
  }

  if (!focusWithin) return handlers

  return {
    ...handlers,
    onFocus: (event: FocusEvent<HTMLElement>) => animate(event.currentTarget, 'hover'),
    onBlur: (event: FocusEvent<HTMLElement>) => {
      const trigger = event.currentTarget
      const focusStaysInside = trigger.contains(event.relatedTarget as Node | null)
      if (!focusStaysInside && !trigger.matches(':hover')) animate(trigger, 'rest')
    },
  }
}
