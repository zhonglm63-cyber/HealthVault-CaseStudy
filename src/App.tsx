import { Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/layout/SiteLayout'
import { ArchitecturePage } from './pages/ArchitecturePage'
import { BuildPage } from './pages/BuildPage'
import { DemoPage } from './pages/DemoPage'
import { ProductPage } from './pages/ProductPage'

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<ProductPage />} />
        <Route path="architecture" element={<ArchitecturePage />} />
        <Route path="build" element={<BuildPage />} />
        <Route path="demo" element={<DemoPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

