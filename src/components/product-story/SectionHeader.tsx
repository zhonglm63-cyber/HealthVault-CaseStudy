import type { SectionHeader as SectionHeaderContent } from '../../content/types'

interface SectionHeaderProps {
  content: SectionHeaderContent
  titleId: string
}

export function SectionHeader({ content, titleId }: SectionHeaderProps) {
  return (
    <header className="story-section-header">
      <p className="story-eyebrow">{content.eyebrow}</p>
      <div className="story-section-header__copy">
        <h2 id={titleId}>{content.title}</h2>
        <p>{content.description}</p>
      </div>
    </header>
  )
}

