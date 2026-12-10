import { Link } from '@tanstack/react-router'
import type { CatalogPiece } from '../types/catalog'
import { useCart } from '../contexts/CartContext'
import { CATEGORIES, COMPLETENESS_LABELS } from '../data/categories'
import { ImagePlaceholder } from './ImagePlaceholder'

export function ProductCard({ piece }: { piece: CatalogPiece }) {
  const { hasItem, toggleItem } = useCart()
  const selected = hasItem(piece.id)
  const category = CATEGORIES.find((candidate) => candidate.slug === piece.category)

  return (
    <article className="overflow-hidden rounded-2xl bg-background shadow-md">
      <Link to={`/products/${piece.id}`} className="block h-64 overflow-hidden">
        {piece.imageUrls[0] ? (
          <img
            src={piece.imageUrls[0]}
            alt={piece.title}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <ImagePlaceholder
            label="Foto futura"
            hint="Imagem não cadastrada"
            className="rounded-none"
          />
        )}
      </Link>

      <div className="p-5">
        <div className="mb-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-accent">
            {category?.label ?? piece.category}
          </span>
          {piece.completeness && (
            <span className="rounded-full bg-surface-alt px-3 py-1 text-xs font-semibold text-text-secondary">
              {COMPLETENESS_LABELS[piece.completeness]}
            </span>
          )}
        </div>

        <h2 className="font-display text-2xl font-bold text-heading">{piece.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {[piece.collectionName, piece.era, piece.condition]
            .filter(Boolean)
            .join(' · ') || piece.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <Link
            to={`/products/${piece.id}`}
            className="text-sm font-semibold text-primary hover:text-accent"
          >
            Ver detalhes
          </Link>
          <button
            type="button"
            onClick={() => toggleItem(piece.id)}
            className={`rounded-md border px-3 py-2 text-xs font-semibold ${
              selected
                ? 'border-primary bg-primary text-white'
                : 'border-primary text-primary hover:bg-primary hover:text-white'
            }`}
          >
            {selected ? 'Na sacola' : 'Adicionar à sacola'}
          </button>
        </div>
      </div>
    </article>
  )
}
