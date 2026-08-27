import type { CSSProperties } from 'react'
import type {
  Scenario,
  ScenarioStatus,
  ScenarioStatusLabels,
  ScenarioUniverseContent,
} from '../../content/types'
import { RevealSection } from './RevealSection'
import { SectionHeader } from './SectionHeader'

interface ScenarioUniverseProps {
  content: ScenarioUniverseContent
}

const bubblePositions = [
  { x: '0%', y: '10%', driftX: '6px', driftY: '-8px', duration: '7.2s', delay: '-1.4s' },
  { x: '34%', y: '0%', driftX: '-5px', driftY: '7px', duration: '8.8s', delay: '-4.3s' },
  { x: '73%', y: '12%', driftX: '8px', driftY: '5px', duration: '6.6s', delay: '-2.7s' },
  { x: '18%', y: '44%', driftX: '-7px', driftY: '-9px', duration: '9.4s', delay: '-6.1s' },
  { x: '51%', y: '39%', driftX: '4px', driftY: '10px', duration: '7.8s', delay: '-3.8s' },
  { x: '76%', y: '54%', driftX: '-8px', driftY: '6px', duration: '8.4s', delay: '-5.2s' },
  { x: '2%', y: '71%', driftX: '7px', driftY: '-5px', duration: '6.2s', delay: '-1.9s' },
  { x: '42%', y: '69%', driftX: '-4px', driftY: '-8px', duration: '9s', delay: '-7.4s' },
] as const

type BubbleStyle = CSSProperties & {
  '--bubble-x': string
  '--bubble-y': string
  '--bubble-drift-x': string
  '--bubble-drift-y': string
  '--bubble-duration': string
  '--bubble-delay': string
}

function ScenarioBubble({
  scenario,
  labels,
  index,
}: {
  scenario: Scenario
  labels: ScenarioStatusLabels
  index: number
}) {
  const position = bubblePositions[index % bubblePositions.length]
  const style: BubbleStyle = {
    '--bubble-x': position.x,
    '--bubble-y': position.y,
    '--bubble-drift-x': position.driftX,
    '--bubble-drift-y': position.driftY,
    '--bubble-duration': position.duration,
    '--bubble-delay': position.delay,
  }

  return (
    <div
      className={`scenario-bubble-wrap scenario-bubble-wrap--${scenario.size}`}
      style={style}
    >
      <article
        className={`scenario-bubble scenario-bubble--${scenario.status}`}
        tabIndex={0}
      >
        <div className="scenario-bubble__face">
          <span>{labels[scenario.status as ScenarioStatus]}</span>
          <h3>{scenario.title}</h3>
        </div>
        <p className="scenario-bubble__description">{scenario.description}</p>
      </article>
    </div>
  )
}

export function ScenarioUniverse({ content }: ScenarioUniverseProps) {
  return (
    <RevealSection
      className="product-story-section scenario-universe"
      labelledBy="scenario-universe-title"
    >
      <SectionHeader content={content} titleId="scenario-universe-title" />

      <div className="scenario-universe__canvas">
        {content.scenarios.map((scenario, index) => (
          <ScenarioBubble
            key={scenario.title}
            scenario={scenario}
            labels={content.statusLabels}
            index={index}
          />
        ))}
      </div>
    </RevealSection>
  )
}
