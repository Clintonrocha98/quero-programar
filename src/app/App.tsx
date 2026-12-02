import { lazy, Suspense } from 'react'
import { BrowserRouter, Outlet, Routes, Route, useLocation } from 'react-router-dom'
import Header from '@/app/components/header'
import { AppLayout } from '@/app/components/layout'
import { SidebarDrawer } from '@/app/components/sidebar'
import { SidebarProvider } from '@/app/contexts/sidebar-provider'
import { Skeleton } from '@/components/ui/skeleton'
import HomePage from '@/features/home/pages/home'
import TechnologiesPage from '@/features/technologies/pages/technologies-list'
import ResourcesPage from '@/features/resources/pages/resources'
import NotFound from '@/components/not-found'
import ArticlesPage from '@/features/articles/pages/articles'
import StudyPlanPage from '@/features/study-plan/pages/study-plan'
import TechnologyDetailsPage from '@/features/technologies/pages/technology-details'
import DebugGuidePage from '@/features/debugging/pages/debug-guide'
import FourNoobsPage from '@/features/4noobs/pages/4noobs-list'
import FourNoobsCategoryPage from '@/features/4noobs/pages/4noobs-details'
import GuideHubPage from '@/features/guide/pages/guide-hub'
import MentoringHubPage from '@/features/mentoring/pages/mentoring-hub'
import MentoringPage from '@/features/mentoring/pages/mentoring-page'
import SystemDesignOverview from '@/features/system-design/pages/system-design-overview'
import SystemDesignTopic from '@/features/system-design/pages/system-design-topic'
import SystemDesignSidebar from '@/features/system-design/pages/system-design-sidebar'
import { useSeo } from '@/app/hooks/use-seo'

const ResumePage = lazy(() => import('@/features/resume/pages/resume'))

function QueroProgramarLayout() {
  const { pathname } = useLocation()

  const isHome = pathname === '/'
  const isResume = pathname === '/guia/curriculo'
  const isMentoring = pathname === '/mentoria' || pathname.startsWith('/mentoria/')
  const isSystemDesign = pathname === '/system-design'
  const width = isResume ? 'wide' : isMentoring || isHome || isSystemDesign ? 'medium' : 'default'

  return (
    <AppLayout width={width} footer={!isHome}>
      <Outlet />
    </AppLayout>
  )
}

function LayoutSystemDesign() {
  return (
    <div className="bg-metal-950">
      <SidebarDrawer hiddenFrom="xl">
        <SystemDesignSidebar />
      </SidebarDrawer>

      <aside className="hidden xl:fixed xl:inset-y-0 xl:z-30 xl:flex xl:w-72 xl:flex-col">
        <div className="flex grow flex-col overflow-y-auto border-r border-metal-800 bg-metal-950 pt-4">
          <SystemDesignSidebar />
        </div>
      </aside>

      <div className="xl:pl-72">
        <Outlet />
      </div>
    </div>
  )
}

function AppRoutes() {
  useSeo()

  return (
    <Routes>
      <Route element={<QueroProgramarLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/tecnologias" element={<TechnologiesPage />} />
        <Route path="/plano-de-estudos" element={<StudyPlanPage />} />
        <Route path="/tecnologias/:name" element={<TechnologyDetailsPage />} />
        <Route path="/recursos" element={<ResourcesPage />} />
        <Route path="/artigos" element={<ArticlesPage />} />
        <Route path="/como-debugar" element={<DebugGuidePage />} />
        <Route path="/he4rt/4noobs" element={<FourNoobsPage />} />
        <Route path="/he4rt/4noobs/:categoryId" element={<FourNoobsCategoryPage />} />
        <Route path="/guia" element={<GuideHubPage />} />
        <Route
          path="/guia/curriculo"
          element={
            <Suspense
              fallback={
                <div className="mx-auto w-full max-w-[800px] space-y-4 py-10">
                  <Skeleton variant="text" width="40%" height={32} />
                  <Skeleton variant="rectangular" height={600} />
                </div>
              }
            >
              <ResumePage />
            </Suspense>
          }
        />
        <Route path="/mentoria" element={<MentoringHubPage />} />
        <Route path="/mentoria/:page" element={<MentoringPage />} />
        <Route path="/system-design" element={<SystemDesignOverview />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route element={<LayoutSystemDesign />}>
        <Route path="/system-design/:topic" element={<SystemDesignTopic />} />
      </Route>
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <SidebarProvider>
        <Header />
        <AppRoutes />
      </SidebarProvider>
    </BrowserRouter>
  )
}

export default App
