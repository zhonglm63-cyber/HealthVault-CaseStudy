import { Outlet } from 'react-router-dom'
import { SiteHeader } from './SiteHeader'

export function SiteLayout() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="site-main">
        <Outlet />
      </main>
    </div>
  )
}

