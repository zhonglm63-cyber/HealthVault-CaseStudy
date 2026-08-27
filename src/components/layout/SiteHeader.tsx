import { NavLink } from 'react-router-dom'

const brandTitle = 'HealthVault-CaseStudy'

const navigation = [
  { label: 'Product Story', to: '/', end: true },
  { label: 'Architecture Decisions', to: '/architecture' },
  { label: 'Build Process', to: '/build' },
  { label: 'MVP', to: '/demo' },
] as const

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink className="site-brand" to="/" aria-label="Health Vault home">
          <span className="site-brand__mark" aria-hidden="true" />
          <span>{brandTitle}</span>
        </NavLink>

        <nav className="site-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) =>
                `site-nav__link${isActive ? ' site-nav__link--active' : ''}`
              }
              end={'end' in item ? item.end : undefined}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
