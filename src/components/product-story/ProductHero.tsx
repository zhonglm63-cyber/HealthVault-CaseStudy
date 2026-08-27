import type { ProductStoryContent } from '../../content/types'

interface ProductHeroProps {
  content: ProductStoryContent
}

export function ProductHero({ content }: ProductHeroProps) {
  const metaItems = content.hero.meta.split(' / ')

  return (
    <section className="product-hero" aria-labelledby="product-hero-title">
      <div className="product-hero__copy">
        <p className="story-eyebrow product-hero__eyebrow">{content.hero.eyebrow}</p>
        <h1 id="product-hero-title">{content.title}</h1>
        <p className="product-hero__subtitle">{content.subtitle}</p>
        <p className="product-hero__description">{content.description}</p>

        <div className="product-hero__meta">
          {content.status ? <span>{content.status}</span> : null}
          <ul>
            {metaItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="health-record" aria-label={content.hero.visualTitle}>
        <div className="health-record__header">
          <div>
            <p>{content.hero.visualStatus}</p>
            <h2>{content.hero.visualTitle}</h2>
          </div>
          <span className="health-record__pulse" aria-hidden="true" />
        </div>

        <p className="health-record__description">
          {content.hero.visualDescription}
        </p>

        <div className="health-record__timeline">
          <svg
            className="health-record__path"
            viewBox="0 0 48 360"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M24 4 C5 78 44 112 23 182 C7 235 38 282 24 356" />
          </svg>
          <ol>
            {content.hero.events.map((event, index) => (
              <li key={event.title}>
                <span className="health-record__node" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <p>{event.kind}</p>
                  <h3>{event.title}</h3>
                  <span>{event.description}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

