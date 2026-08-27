import type { ArchitectureContent } from '../../content/types'
import { usePageReveal } from '../../hooks/usePageReveal'
import { CaseStudyHero } from '../case-study/CaseStudyHero'
import { CaseStudySectionHeader } from '../case-study/CaseStudySectionHeader'
import { FlowSequence } from '../case-study/FlowSequence'

interface ArchitectureViewProps {
  content: ArchitectureContent
}

export function ArchitectureView({ content }: ArchitectureViewProps) {
  const pageRef = usePageReveal()
  const {
    productLoop,
    trustArchitecture,
    technicalArchitecture,
    productDecisions,
    safetyBoundary,
  } = content

  return (
    <div ref={pageRef} className="case-page architecture-page">
      <CaseStudyHero content={content} />

      <section className="case-section architecture-loop" aria-labelledby="architecture-loop-title">
        <CaseStudySectionHeader
          content={productLoop}
          titleId="architecture-loop-title"
        />
        <FlowSequence steps={productLoop.nodes} className="architecture-loop__flow" />
      </section>

      <section className="case-section trust-architecture" aria-labelledby="trust-architecture-title">
        <CaseStudySectionHeader
          content={trustArchitecture}
          titleId="trust-architecture-title"
        />
        <p className="trust-architecture__statement">{trustArchitecture.statement}</p>
        <ol className="trust-architecture__layers">
          {trustArchitecture.layers.map((layer) => (
            <li
              key={layer.id}
              className={`trust-layer trust-layer--${layer.status}`}
            >
              <span className="trust-layer__index">{layer.id}</span>
              <div>
                <p>{layer.label}</p>
                <h3>{layer.title}</h3>
                <span>{layer.description}</span>
              </div>
            </li>
          ))}
        </ol>
        <blockquote className="trust-architecture__note">
          {trustArchitecture.trustedNote}
        </blockquote>
      </section>

      <section className="case-section technical-architecture" aria-labelledby="technical-architecture-title">
        <CaseStudySectionHeader
          content={technicalArchitecture}
          titleId="technical-architecture-title"
        />
        <div className="technical-architecture__layout">
          <ol className="technical-stack">
            {technicalArchitecture.layers.map((layer, index) => (
              <li key={`${layer.title}-${index}`}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <p>{layer.title}</p>
                  <h3>{layer.technology}</h3>
                  <small>{layer.description}</small>
                </div>
              </li>
            ))}
          </ol>
          <aside className="technical-architecture__aside">
            <div className="technical-data-layer">
              <p>{technicalArchitecture.dataLabel}</p>
              <h3>{technicalArchitecture.dataValue}</h3>
              <span>{technicalArchitecture.dataDescription}</span>
            </div>
            <div className="technical-boundaries">
              <h3>{technicalArchitecture.boundariesLabel}</h3>
              <ul>
                {technicalArchitecture.boundaries.map((boundary) => (
                  <li key={boundary}>{boundary}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="case-section product-decisions" aria-labelledby="product-decisions-title">
        <CaseStudySectionHeader
          content={productDecisions}
          titleId="product-decisions-title"
        />
        <div className="decision-document">
          {productDecisions.decisions.map((decision, index) => (
            <details key={decision.id} className="decision-entry" open={index === 0}>
              <summary>
                <span>{decision.id}</span>
                <h3>{decision.title}</h3>
                <i aria-hidden="true" />
              </summary>
              <div className="decision-entry__body">
                <dl>
                  <div>
                    <dt>{productDecisions.problemLabel}</dt>
                    <dd>{decision.problem}</dd>
                  </div>
                  <div>
                    <dt>{productDecisions.decisionLabel}</dt>
                    <dd>{decision.decision}</dd>
                  </div>
                  <div>
                    <dt>{productDecisions.reasonLabel}</dt>
                    <dd>{decision.reason}</dd>
                  </div>
                  <div>
                    <dt>{productDecisions.impactLabel}</dt>
                    <dd>{decision.impact}</dd>
                  </div>
                </dl>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="case-section safety-boundary" aria-labelledby="safety-boundary-title">
        <CaseStudySectionHeader
          content={safetyBoundary}
          titleId="safety-boundary-title"
        />
        <div className="safety-boundary__columns">
          <article className="safety-column safety-column--can">
            <h3>{safetyBoundary.canTitle}</h3>
            <ul>
              {safetyBoundary.can.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="safety-column safety-column--cannot">
            <h3>{safetyBoundary.cannotTitle}</h3>
            <ul>
              {safetyBoundary.cannot.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </div>
  )
}
