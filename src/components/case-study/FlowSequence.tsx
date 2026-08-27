import type { ProcessStep } from '../../content/types'

interface FlowSequenceProps {
  steps: readonly ProcessStep[]
  className?: string
}

export function FlowSequence({ steps, className = '' }: FlowSequenceProps) {
  return (
    <ol className={`case-flow-sequence ${className}`.trim()}>
      {steps.map((step, index) => (
        <li key={`${step.title}-${index}`}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
