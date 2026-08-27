import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { BuildContent, ProcessFlowContent } from '../../content/types'
import { usePageReveal } from '../../hooks/usePageReveal'
import { CaseStudyHero } from '../case-study/CaseStudyHero'
import { CaseStudySectionHeader } from '../case-study/CaseStudySectionHeader'
import { FlowSequence } from '../case-study/FlowSequence'

interface BuildProcessViewProps {
  content: BuildContent
}

function ProcessFlowSection({
  content,
  titleId,
  variant,
}: {
  content: ProcessFlowContent
  titleId: string
  variant: 'coding' | 'conflict'
}) {
  return (
    <section
      className={`case-section process-flow-section process-flow-section--${variant}`}
      aria-labelledby={titleId}
    >
      <CaseStudySectionHeader content={content} titleId={titleId} />
      <blockquote className="process-flow-section__callout">{content.callout}</blockquote>
      <FlowSequence steps={content.steps} />
    </section>
  )
}

export function BuildProcessView({ content }: BuildProcessViewProps) {
  const pageRef = usePageReveal()
  const { phases, aiCoding, architectureConflict, validationFindings, currentStatus } =
    content
  const [activePhase, setActivePhase] = useState(phases.phases[0]?.id ?? '')
  const phaseRefs = useRef<Array<HTMLElement | null>>([])
  const activePhaseIndex = Math.max(
    phases.phases.findIndex((phase) => phase.id === activePhase),
    0,
  )
  const phaseProgress =
    phases.phases.length > 1
      ? activePhaseIndex / (phases.phases.length - 1)
      : 1
  const phaseNavStyle = {
    '--phase-progress': phaseProgress,
  } as CSSProperties

  useEffect(() => {
    const elements = phaseRefs.current.filter(
      (element): element is HTMLElement => element !== null,
    )

    if (!elements.length || !('IntersectionObserver' in window)) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleEntry) {
          setActivePhase(visibleEntry.target.getAttribute('data-phase-id') ?? '')
        }
      },
      {
        rootMargin: '-18% 0px -58%',
        threshold: [0.1, 0.35, 0.65],
      },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [phases.phases])

  const scrollToPhase = (index: number) => {
    phaseRefs.current[index]?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    })
  }

  return (
    <div ref={pageRef} className="case-page build-page">
      <CaseStudyHero content={content} />

      <section className="case-section phase-timeline" aria-labelledby="phase-timeline-title">
        <CaseStudySectionHeader content={phases} titleId="phase-timeline-title" />
        <div className="phase-timeline__layout">
          <nav
            className="phase-timeline__nav"
            aria-label={phases.title}
            style={phaseNavStyle}
          >
            <ol>
              {phases.phases.map((phase, index) => (
                <li key={phase.id}>
                  <button
                    type="button"
                    className={activePhase === phase.id ? 'is-active' : ''}
                    onClick={() => scrollToPhase(index)}
                  >
                    <span>{phases.phaseLabel} {phase.id}</span>
                    <strong>{phase.title}</strong>
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className="phase-timeline__content">
            {phases.phases.map((phase, index) => (
              <article
                key={phase.id}
                ref={(element) => {
                  phaseRefs.current[index] = element
                }}
                className={`phase-entry${activePhase === phase.id ? ' is-active' : ''}`}
                data-phase-id={phase.id}
                id={`phase-${phase.id}`}
              >
                <header>
                  <div>
                    <p>{phases.phaseLabel} {phase.id}</p>
                    <h3>{phase.title}</h3>
                    <span>{phase.subtitle}</span>
                  </div>
                  <strong>{phase.status}</strong>
                </header>
                <div className="phase-entry__body">
                  <div>
                    <h4>{phases.goalLabel}</h4>
                    <p>{phase.goal}</p>
                  </div>
                  <div>
                    <h4>{phases.outcomesLabel}</h4>
                    <ul>
                      {phase.outcomes.map((outcome) => (
                        <li key={outcome}>{outcome}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="phase-entry__decision">
                    <h4>{phases.decisionLabel}</h4>
                    <p>{phase.decision}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProcessFlowSection
        content={aiCoding}
        titleId="ai-coding-title"
        variant="coding"
      />
      <ProcessFlowSection
        content={architectureConflict}
        titleId="architecture-conflict-title"
        variant="conflict"
      />

      <section className="case-section validation-findings" aria-labelledby="validation-findings-title">
        <CaseStudySectionHeader
          content={validationFindings}
          titleId="validation-findings-title"
        />
        <div className="validation-findings__list">
          {validationFindings.findings.map((finding) => (
            <article key={finding.id} className={`finding finding--${finding.classification}`}>
              <header>
                <span>{finding.id}</span>
                <p>
                  {finding.classification === 'observed'
                    ? validationFindings.observedLabel
                    : validationFindings.futureValidationLabel}
                </p>
              </header>
              <h3>{finding.title}</h3>
              <p>{finding.summary}</p>
              <div className="finding__result">
                <span>{validationFindings.resultLabel}</span>
                <strong>{finding.result}</strong>
              </div>
              <ul>
                {finding.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="case-section current-status" aria-labelledby="current-status-title">
        <CaseStudySectionHeader content={currentStatus} titleId="current-status-title" />
        <div className="current-status__layout">
          <div>
            <h3>{currentStatus.phaseLabel}</h3>
            <ol className="current-status__phases">
              {phases.phases.map((phase) => (
                <li key={phase.id}>
                  <span>{phases.phaseLabel} {phase.id} · {phase.title}</span>
                  <strong>{phase.status}</strong>
                </li>
              ))}
            </ol>
          </div>
          <div className="current-status__next">
            <h3>{currentStatus.nextLabel}</h3>
            <ol>
              {currentStatus.next.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  )
}
