import { ArchitectureView } from '../components/architecture/ArchitectureView'
import { loadArchitectureContent } from '../content/loader'
import '../styles/step-four.css'

export function ArchitecturePage() {
  const content = loadArchitectureContent()
  return <ArchitectureView content={content} />
}
