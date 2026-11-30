import { useRef } from 'react'
import type { LucideIcon } from 'lucide-react'
import { gsap } from '@/lib/gsap'
import { useStateMotion } from '@/hooks/use-state-motion'

interface ToggleIconProps {
  icon: LucideIcon
  open: boolean
  degrees: number
  className?: string
}

export function ToggleIcon({ icon: Icon, open, degrees, className }: ToggleIconProps) {
  const ref = useRef<SVGSVGElement>(null)

  useStateMotion(
    (instant) => {
      gsap.to(ref.current, { rotation: open ? degrees : 0, duration: instant ? 0 : 0.15, ease: 'power2.out' })
    },
    { scope: ref, dependencies: [open] },
  )

  return <Icon ref={ref} aria-hidden="true" className={className} />
}
