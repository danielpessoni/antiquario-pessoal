import { Link } from '@tanstack/react-router'
import type { CatalogPiece } from '../types/catalog'
import { CATEGORIES } from '../data/categories'
import capaColecoesUrl from '../products/images/site/vitrine/capa-colecoes.jpg'
import capaAvulsosUrl from '../products/images/site/vitrine/capa-avulsos.jpg'
import bonecosDisneyUrl from '../products/images/brinquedos/bonecos-grandes-disney.jpg'
import jogoConstrucaoPecasUrl from '../products/images/jogos/construcoes-mecanicas-piacentini/jogo-construcao-pecas.jpg'
import { ImagePlaceholder } from './ImagePlaceholder'

const categoryImages: Partial<Record<(typeof CATEGORIES)[number]['slug'], string>> = {
  colecoes: capaColecoesUrl,
  'pecas-avulsas': capaAvulsosUrl,
  'brinquedos-avulsos': bonecosDisneyUrl,
  jogos: jogoConstrucaoPecasUrl,
}

export function Categories({ pieces }: { pieces: CatalogPiece[] }) {
  return (
    <section className="mt-12" aria-labelledby="categories-heading">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Navegue pelo acervo
          </p>
          <h2
            id="categories-heading"
            className="mt-2 font-display text-3xl font-bold text-heading md:text-4xl"
          >
            Categorias
          </h2>
        </div>
      </div>

      <div className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {CATEGORIES.map((category) => {
          const count = pieces.filter((piece) => piece.category === category.slug).length
          const countLabel = `${count} ${count === 1 ? 'peça' : 'peças'}`
          const categoryImage = categoryImages[category.slug]

          return (
            <Link
              key={category.slug}
              to={`/products/category/${category.slug}`}
              className="relative h-[400px] w-[86%] shrink-0 snap-start overflow-hidden rounded-[20px] bg-surface-alt sm:w-[48%] lg:w-auto"
            >
              {categoryImage ? (
                <img
                  src={categoryImage}
                  alt={`Vitrine de ${category.label}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <ImagePlaceholder
                  label={category.label}
                  hint="Foto futura da categoria"
                  className="rounded-[20px]"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16 text-white">
                <span className="block font-display text-2xl font-semibold">
                  {category.label}
                </span>
                <span className="mt-1 block text-xs opacity-80">{countLabel}</span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
