import type { SectionHeader } from '../../content/types'

interface CaseStudySectionHeaderProps {
  content: SectionHeader
  titleId: string
}

export function CaseStudySectionHeader({
  content,
  titleId,
}: CaseStudySectionHeaderProps) {
  return (
    <header className="case-section-heading">
      <p className="case-eyebrow">{content.eyebrow}</p>
      <div>
        <h2 id={titleId}>{content.title}</h2>
        <p>{content.description}</p>
      </div>
    </header>
  )
}
