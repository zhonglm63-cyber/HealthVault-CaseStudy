import { BuildProcessView } from '../components/build/BuildProcessView'
import { loadBuildContent } from '../content/loader'
import '../styles/step-four.css'

export function BuildPage() {
  const content = loadBuildContent()
  return <BuildProcessView content={content} />
}
