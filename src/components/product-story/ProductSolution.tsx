import type { ProductSolutionContent } from '../../content/types'
import { RevealSection } from './RevealSection'
import { SectionHeader } from './SectionHeader'

interface ProductSolutionProps {
  content: ProductSolutionContent
}

export function ProductSolution({ content }: ProductSolutionProps) {
  return (
    <RevealSection
      className="product-story-section product-solution"
      labelledBy="product-solution-title"
    >
      <SectionHeader content={content} titleId="product-solution-title" />

      <div className="solution-flow" aria-label={content.flowLabel}>
        <ol>
          {content.layers.map((layer, index) => (
            <li key={layer.title} className="solution-layer">
              <div className="solution-layer__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div className="solution-layer__heading">
                <p>{layer.subtitle}</p>
                <h3>{layer.title}</h3>
                <span>{layer.description}</span>
              </div>
              <ul>
                {layer.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  )
}

