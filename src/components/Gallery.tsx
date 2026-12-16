import { Link } from '@tanstack/react-router'
import type { CatalogPiece } from '../types/catalog'
import { ImagePlaceholder } from './ImagePlaceholder'

interface GalleryTileProps {
  piece?: CatalogPiece
  label: string
  className: string
  linkLabel: string
}

function GalleryTile({
  piece,
  label,
  className,
  linkLabel,
}: GalleryTileProps) {
  return (
    <article className={`group relative overflow-hidden rounded-[20px] ${className}`}>
      {piece?.imageUrls[0] ? (
        <img
          src={piece.imageUrls[0]}
          alt={piece.title}
          className="h-full w-full bg-surface-alt object-contain"
        />
      ) : (
        <ImagePlaceholder
          label={label}
          hint="Foto futura do acervo"
          className="rounded-[20px]"
        />
      )}
      <div className="absolute inset-0 flex items-end bg-black/20 p-5 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
        <Link
          to="/products"
          className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-heading"
        >
          {linkLabel}
        </Link>
      </div>
    </article>
  )
}

export function Gallery({ pieces }: { pieces: CatalogPiece[] }) {
  return (
    <section className="mt-16" aria-labelledby="gallery-heading">
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          Destaques editoriais
        </p>
        <h2
          id="gallery-heading"
          className="mt-2 font-display text-3xl font-bold text-heading md:text-4xl"
        >
          Galeria do Acervo
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-4 md:grid-rows-[repeat(3,300px)]">
        <GalleryTile
          piece={pieces[0]}
          label="Destaque principal"
          linkLabel="Ver Acervo"
          className="h-[420px] md:col-span-2 md:row-span-2 md:col-start-1 md:row-start-1 md:h-auto"
        />
        <GalleryTile
          piece={pieces[1]}
          label="Coleção em destaque"
          linkLabel="Explorar Coleções"
          className="h-[240px] md:col-span-2 md:col-start-3 md:row-start-1 md:h-auto"
        />
        <GalleryTile
          label="Detalhes históricos"
          linkLabel="Ver Acervo"
          className="h-[240px] md:col-start-3 md:row-start-2 md:row-span-2 md:h-auto"
        />
        <GalleryTile
          label="Peça de coleção"
          linkLabel="Explorar Coleções"
          className="h-[240px] md:col-start-4 md:row-start-2 md:h-auto"
        />
        <GalleryTile
          piece={pieces[2]}
          label="Conjunto em destaque"
          linkLabel="Ver Acervo"
          className="h-[240px] md:col-span-2 md:col-start-1 md:row-start-3 md:h-auto"
        />
        <GalleryTile
          label="Acervo em detalhe"
          linkLabel="Ver Acervo"
          className="h-[240px] md:col-start-4 md:row-start-3 md:h-auto"
        />
      </div>
    </section>
  )
}
