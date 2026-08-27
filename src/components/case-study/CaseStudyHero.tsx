import type { PageFrontmatter } from '../../content/types'

interface CaseStudyHeroProps {
  content: PageFrontmatter
}

export function CaseStudyHero({ content }: CaseStudyHeroProps) {
  return (
    <header className="case-hero">
      <div className="case-hero__meta">
        {content.status ? <span>{content.status}</span> : null}
        <p>{content.description}</p>
      </div>
      <h1>{content.title}</h1>
      <p className="case-hero__subtitle">{content.subtitle}</p>
    </header>
  )
}
