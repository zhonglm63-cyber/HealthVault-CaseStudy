import { ProductStoryView } from '../components/product-story/ProductStoryView'
import { loadProductStoryContent } from '../content/loader'
import '../styles/product-story.css'

export function ProductPage() {
  const content = loadProductStoryContent()

  return (
    <div className="product-story-page">
      <ProductStoryView content={content} />
    </div>
  )
}
