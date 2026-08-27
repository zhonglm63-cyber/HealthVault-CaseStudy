import { MvpDemoView } from '../components/demo/MvpDemoView'
import { loadDemoContent } from '../content/loader'
import '../styles/step-four.css'

export function DemoPage() {
  const content = loadDemoContent()
  return <MvpDemoView content={content} />
}
