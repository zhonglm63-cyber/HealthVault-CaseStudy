import type { PageContent } from '../../content/types'

interface PageIntroProps {
  content: Pick<PageContent, 'title' | 'subtitle' | 'description'>
}

export function PageIntro({ content }: PageIntroProps) {
  return (
    <header className="page-intro">
      <h1 className="page-intro__title">{content.title}</h1>
      <p className="page-intro__subtitle">{content.subtitle}</p>
      <p className="page-intro__description">{content.description}</p>
    </header>
  )
}

