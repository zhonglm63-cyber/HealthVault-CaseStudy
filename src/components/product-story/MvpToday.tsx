import type { MvpTodayContent } from '../../content/types'
import { RevealSection } from './RevealSection'
import { SectionHeader } from './SectionHeader'

interface MvpTodayProps {
  content: MvpTodayContent
}

export function MvpToday({ content }: MvpTodayProps) {
  return (
    <RevealSection
      className="product-story-section mvp-today"
      labelledBy="mvp-today-title"
    >
      <SectionHeader content={content} titleId="mvp-today-title" />

      <div className="mvp-today__groups">
        {content.groups.map((group) => (
          <article
            key={group.status}
            className={`mvp-group mvp-group--${group.status}`}
          >
            <header>
              <div>
                <h3>{group.title}</h3>
                <p>{group.note}</p>
              </div>
              <span aria-hidden="true" />
            </header>
            <ul>
              {group.items.map((item, index) => (
                <li key={item}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </RevealSection>
  )
}

