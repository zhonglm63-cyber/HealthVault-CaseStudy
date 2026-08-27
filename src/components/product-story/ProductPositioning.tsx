import type { ProductPositioningContent } from '../../content/types'
import { RevealSection } from './RevealSection'
import { SectionHeader } from './SectionHeader'

interface ProductPositioningProps {
  content: ProductPositioningContent
}

export function ProductPositioning({ content }: ProductPositioningProps) {
  return (
    <RevealSection
      className="product-story-section product-positioning"
      labelledBy="product-positioning-title"
    >
      <SectionHeader content={content} titleId="product-positioning-title" />

      <div className="product-positioning__columns">
        {content.columns.map((column) => (
          <div
            key={column.type}
            className={`positioning-column positioning-column--${column.type}`}
          >
            <h3>{column.title}</h3>
            <ul>
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <blockquote className="positioning-callout">
        <span aria-hidden="true" />
        <p>{content.callout}</p>
      </blockquote>
    </RevealSection>
  )
}

