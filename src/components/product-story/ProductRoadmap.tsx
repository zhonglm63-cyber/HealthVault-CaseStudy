import type { ProductRoadmapContent } from '../../content/types'
import { RevealSection } from './RevealSection'
import { SectionHeader } from './SectionHeader'

interface ProductRoadmapProps {
  content: ProductRoadmapContent
}

export function ProductRoadmap({ content }: ProductRoadmapProps) {
  const stages = [
    { id: 'now', label: content.labels.now, items: content.roadmap.now },
    { id: 'next', label: content.labels.next, items: content.roadmap.next },
    { id: 'later', label: content.labels.later, items: content.roadmap.later },
  ] as const

  return (
    <RevealSection
      className="product-story-section product-roadmap"
      labelledBy="product-roadmap-title"
    >
      <SectionHeader content={content} titleId="product-roadmap-title" />

      <p className="product-roadmap__notice">{content.futureNotice}</p>

      <ol className="product-roadmap__stages">
        {stages.map((stage, index) => (
          <li key={stage.id} className={`roadmap-stage roadmap-stage--${stage.id}`}>
            <header>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{stage.label}</h3>
            </header>
            <ul>
              {stage.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </RevealSection>
  )
}

