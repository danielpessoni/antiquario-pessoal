import { Categories } from '../components/Categories'
import { Gallery } from '../components/Gallery'
import { Hero } from '../components/Hero'
import { getCatalogPieces } from '../data/catalog'

export function HomePage() {
  const pieces = getCatalogPieces()

  return (
    <div className="container pt-28 md:pt-32">
      <Hero />
      <Categories pieces={pieces} />
      <Gallery pieces={pieces} />
    </div>
  )
}
