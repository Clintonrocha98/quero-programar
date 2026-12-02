import { useEffect, useRef, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { useSidebar } from '@/app/hooks/use-sidebar'
import { Sidebar } from './sidebar'
import { cn } from '@/lib/utils'
import { gsap } from '@/lib/gsap'
import { useStateMotion } from '@/hooks/use-state-motion'

interface SidebarDrawerProps {
  children?: ReactNode
  ocultoAPartirDe?: 'lg' | 'xl'
}

const ocultar = { lg: 'lg:hidden', xl: 'xl:hidden' }

export function SidebarDrawer({ children, ocultoAPartirDe = 'lg' }: SidebarDrawerProps) {
  const { isOpen, closeSidebar } = useSidebar()
  const drawerRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useStateMotion(
    (instant) => {
      const duration = instant ? 0 : 0.3
      gsap.to(drawerRef.current, { xPercent: isOpen ? 0 : -100, duration, ease: 'power2.inOut' })
      gsap.to(overlayRef.current, { opacity: isOpen ? 1 : 0, duration, ease: 'power2.out' })
    },
    { scope: drawerRef, dependencies: [isOpen] },
  )

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
        closeSidebar()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = ''
    }
  }, [isOpen, closeSidebar])

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeSidebar()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, closeSidebar])

  const fecharAoNavegar = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      closeSidebar()
    }
  }

  return (
    <>
      <div
        ref={overlayRef}
        className={cn(
          'fixed inset-0 z-40 bg-metal-950/50 backdrop-blur-sm',
          ocultar[ocultoAPartirDe],
          !isOpen && 'pointer-events-none',
        )}
        aria-hidden="true"
      />

      <div
        ref={drawerRef}
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-72 bg-metal-950 border-r border-metal-800 shadow-xl',
          ocultar[ocultoAPartirDe],
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        inert={!isOpen}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-metal-800">
          <span className="font-bold text-lg text-metal-100">Menu</span>
          <button
            onClick={closeSidebar}
            className="p-2 rounded-md text-metal-300 hover:text-metal-100 hover:bg-metal-800 transition-colors"
            aria-label="Fechar menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto h-[calc(100vh-4rem)]" onClick={fecharAoNavegar}>
          {children ?? <Sidebar />}
        </div>
      </div>
    </>
  )
}
