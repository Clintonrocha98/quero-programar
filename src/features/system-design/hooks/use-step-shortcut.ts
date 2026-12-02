import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export type StepDirection = -1 | 1

const directionByKey: Record<string, StepDirection> = { ArrowLeft: -1, ArrowRight: 1 }

// Tabs and form fields use the arrow keys. The shortcut must not act on them.
const ARROW_KEY_TARGETS = 'input, textarea, select, [contenteditable="true"], [role="tablist"]'

function shortcutDirection(event: KeyboardEvent): StepDirection | null {
  const direction = directionByKey[event.key]
  const hasModifier = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
  const targetUsesArrows = event.target instanceof Element && event.target.closest(ARROW_KEY_TARGETS) !== null

  if (!direction || hasModifier || targetUsesArrows) {
    return null
  }

  return direction
}

export function useStepShortcut(onMove: (direction: StepDirection) => void) {
  // The listener does not change and always calls the latest onMove. A step change renders in a
  // transition. Without this ref, a key that comes before the effect uses an old setParams and is lost.
  const latestOnMove = useRef(onMove)

  useLayoutEffect(() => {
    latestOnMove.current = onMove
  })

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const direction = shortcutDirection(event)

      if (!direction) return

      event.preventDefault()
      latestOnMove.current(direction)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}

export function usePressedArrow() {
  const [pressed, setPressed] = useState<StepDirection | null>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const direction = shortcutDirection(event)
      if (direction) setPressed(direction)
    }
    const onKeyUp = () => setPressed(null)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onKeyUp)
    }
  }, [])

  return pressed
}
