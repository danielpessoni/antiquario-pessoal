import { Link } from '@tanstack/react-router'
import { ProductCard } from '../components/ProductCard'
import { CATEGORIES, CATEGORY_MAP, isCategorySlug } from '../data/categories'
import { getCatalogPieces, getPiecesByCategory } from '../data/catalog'

export function CatalogPage({ categorySlug }: { categorySlug?: string }) {
  const validCategory = categorySlug ? isCategorySlug(categorySlug) : true

  if (!validCategory) {
    return (
      <section className="container pt-32">
        <div className="mx-auto max-w-xl rounded-2xl bg-background p-8 text-center shadow-md">
          <h1 className="font-display text-4xl font-bold text-heading">
            Categoria não encontrada
          </h1>
          <p className="mt-3 text-text-secondary">
            Esta categoria não existe no acervo configurado.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-block rounded-md bg-primary px-5 py-3 font-semibold text-white"
          >
            Voltar ao acervo
          </Link>
        </div>
      </section>
    )
  }

  const pieces = categorySlug
    ? getPiecesByCategory(categorySlug)
    : getCatalogPieces()
  const category = categorySlug ? CATEGORY_MAP[categorySlug] : undefined
  const countLabel = `${pieces.length} ${pieces.length === 1 ? 'peça' : 'peças'}`

  return (
    <section className="container pt-32">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          Acervo particular
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-heading md:text-5xl">
          {category?.label ?? 'Todo o acervo'}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
          {category?.description ??
            'Marque as peças que despertaram seu interesse. Depois, envie a lista pelo WhatsApp para consultar disponibilidade, valores e condições.'}
        </p>
        <p className="mt-4 max-w-2xl rounded-md border border-accent/30 bg-accent-light px-4 py-3 text-sm font-medium text-heading">
          Este catálogo não exibe preços, não realiza pagamentos e não finaliza
          compras.
        </p>
      </header>

      <nav className="scrollbar-hide mb-8 flex gap-2 overflow-x-auto" aria-label="Filtros do acervo">
        <Link
          to="/products"
          className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${
            !categorySlug
              ? 'border-primary bg-primary text-white'
              : 'border-border bg-background text-heading'
          }`}
        >
          Todas
        </Link>
        {CATEGORIES.map((item) => (
          <Link
            key={item.slug}
            to={`/products/category/${item.slug}`}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${
              categorySlug === item.slug
                ? 'border-primary bg-primary text-white'
                : 'border-border bg-background text-heading'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <p className="mb-5 text-sm text-text-tertiary">{countLabel}</p>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {pieces.map((piece) => (
          <ProductCard key={piece.id} piece={piece} />
        ))}
      </div>
    </section>
  )
}
