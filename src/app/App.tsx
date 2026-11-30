import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "@/app/components/header";
import { AppLayout } from "@/app/components/layout";
import { SidebarProvider } from "@/app/contexts/sidebar-provider";
import { Skeleton } from "@/components/ui/skeleton";
import HomePage from "@/features/home/pages/home";
import TechnologiesPage from "@/features/tecnologias/pages/technologies-list";
import ResourcesPage from "@/features/recursos/pages/resources";
import NotFound from "@/components/not-found";
import ArticlesPage from "@/features/artigos/pages/articles";
import StudyPlanPage from "@/features/plano-de-estudos/pages/study-plan";
import TechnologyDetailsPage from "@/features/tecnologias/pages/technology-details";
import DebugGuidePage from "@/features/como-debugar/pages/debug-guide";
import FourNoobsPage from "@/features/4noobs/pages/4noobs-list";
import FourNoobsCategoryPage from "@/features/4noobs/pages/4noobs-details";
import GuiaHubPage from "@/features/guia/pages/guia-hub";
import MentoriaHubPage from "@/features/mentoria/pages/mentoria-hub";
import MentoriaPagina from "@/features/mentoria/pages/mentoria-pagina";
import { useSeo } from "@/app/hooks/use-seo";

const CurriculoPage = lazy(() => import("@/features/curriculo/pages/curriculo"));

function RoteamentoComLayout() {
  const { pathname } = useLocation()

  useSeo()

  const ehHome = pathname === '/'
  const ehCurriculo = pathname === '/guia/curriculo'
  const ehMentoria = pathname === '/mentoria' || pathname.startsWith('/mentoria/')
  const largura = ehCurriculo ? 'ampla' : ehMentoria || ehHome ? 'media' : 'padrao'

  return (
    <AppLayout largura={largura} rodape={!ehHome}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tecnologias" element={<TechnologiesPage />} />
        <Route path="/plano-de-estudos" element={<StudyPlanPage />} />
        <Route path="/tecnologias/:nome" element={<TechnologyDetailsPage />} />
        <Route path="/recursos" element={<ResourcesPage />} />
        <Route path="/artigos" element={<ArticlesPage />} />
        <Route path="/como-debugar" element={<DebugGuidePage />} />
        <Route path="/he4rt/4noobs" element={<FourNoobsPage />} />
        <Route path="/he4rt/4noobs/:categoryId" element={<FourNoobsCategoryPage />} />
        <Route path="/guia" element={<GuiaHubPage />} />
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
              <CurriculoPage />
            </Suspense>
          }
        />
        <Route path="/mentoria" element={<MentoriaHubPage />} />
        <Route path="/mentoria/:pagina" element={<MentoriaPagina />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AppLayout>
  )
}

function App() {
  return (
    <BrowserRouter>
      <SidebarProvider>
        <Header />
        <RoteamentoComLayout />
      </SidebarProvider>
    </BrowserRouter>
  )
}

export default App;
