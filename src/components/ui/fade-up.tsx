import { useRef, type HTMLAttributes } from 'react'
import { fadeUp } from '@/lib/animations'
import { useEntranceMotion } from '@/hooks/use-entrance-motion'

export function FadeUp(props: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null)

  useEntranceMotion(
    () => {
      fadeUp(ref.current)
    },
    { scope: ref },
  )

  return <div ref={ref} {...props} />
}
