import { ReactNode } from 'react'
import { Sidebar, SidebarDrawer } from '@/app/components/sidebar'
import Footer from '@/app/components/footer'
import { cn } from '@/lib/utils'

type LarguraLayout = 'padrao' | 'media' | 'ampla'

interface AppLayoutProps {
  children: ReactNode
  largura?: LarguraLayout
  rodape?: boolean
  sidebar?: ReactNode
}

const classesLargura: Record<LarguraLayout, string> = {
  padrao: 'max-w-4xl',
  media: 'max-w-6xl',
  ampla: 'max-w-[1440px]',
}

export function AppLayout({ children, largura = 'padrao', rodape = true, sidebar }: AppLayoutProps) {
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
          <div className={cn('container mx-auto px-4', classesLargura[largura])}>{children}</div>
        </main>
        {rodape && <Footer />}
      </div>
    </div>
  )
}
