import type { ProductStoryContent } from '../../content/types'
import { MvpToday } from './MvpToday'
import { ProductHero } from './ProductHero'
import { ProductPositioning } from './ProductPositioning'
import { ProductRoadmap } from './ProductRoadmap'
import { ProductSolution } from './ProductSolution'
import { ScenarioUniverse } from './ScenarioUniverse'

interface ProductStoryViewProps {
  content: ProductStoryContent
}

export function ProductStoryView({ content }: ProductStoryViewProps) {
  return (
    <>
      <ProductHero content={content} />
      <ScenarioUniverse content={content.scenarioUniverse} />
      <ProductPositioning content={content.positioning} />
      <ProductSolution content={content.solution} />
      <MvpToday content={content.mvpToday} />
      <ProductRoadmap content={content.roadmap} />
    </>
  )
}

