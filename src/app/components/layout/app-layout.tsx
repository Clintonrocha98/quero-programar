import { ReactNode } from 'react'
import { Sidebar, SidebarDrawer } from '@/app/components/sidebar'
import Footer from '@/app/components/footer'
import { cn } from '@/lib/utils'

type LayoutWidth = 'default' | 'medium' | 'wide'

interface AppLayoutProps {
  children: ReactNode
  width?: LayoutWidth
  footer?: boolean
  sidebar?: ReactNode
}

const widthClasses: Record<LayoutWidth, string> = {
  default: 'max-w-4xl',
  medium: 'max-w-6xl',
  wide: 'max-w-[1440px]',
}

export function AppLayout({ children, width = 'default', footer = true, sidebar }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-metal-950">
      <SidebarDrawer>{sidebar}</SidebarDrawer>

      <aside className="hidden lg:fixed lg:inset-y-0 lg:z-30 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-metal-800 bg-metal-950 pt-4">
          {sidebar ?? <Sidebar showLogo />}
        </div>
      </aside>

      <div className="lg:pl-72">
        <main className="min-h-[calc(100vh-4rem)] py-10">
          <div className={cn('container mx-auto px-4', widthClasses[width])}>{children}</div>
        </main>
        {footer && <Footer />}
      </div>
    </div>
  )
}
