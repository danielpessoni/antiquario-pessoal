import { Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import type { CatalogPiece } from '../types/catalog'
import manualConstrucaoUrl from '../products/images/jogos/construcoes-mecanicas-piacentini/jogos-construcao-manualunico.jpg'
import { ImagePlaceholder } from './ImagePlaceholder'

interface GalleryTileProps {
  piece?: CatalogPiece
  previousPiece?: CatalogPiece
  isFading?: boolean
  imageIndex?: number
  label: string
  className: string
  linkLabel: string
  imageUrl?: string
}

interface RotatingGalleryTileProps extends Omit<GalleryTileProps, 'piece'> {
  pieces: CatalogPiece[]
  intervalMs: number
  initialDelayMs?: number
  initialIndex?: number
}

const FADE_DURATION_MS = 1600

function GalleryTile({
  piece,
  previousPiece,
  isFading = false,
  imageIndex = 0,
  label,
  className,
  linkLabel,
  imageUrl,
}: GalleryTileProps) {
  const currentImageUrl = piece?.imageUrls[imageIndex] ?? imageUrl
  const previousImageUrl = previousPiece?.imageUrls[imageIndex]

  return (
    <article className={`group relative overflow-hidden rounded-[20px] ${className}`}>
      {currentImageUrl ? (
        <div className="product-image-background absolute inset-0">
          {previousImageUrl && (
            <img
              src={previousImageUrl}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-[1600ms] ease-in-out motion-reduce:duration-0 ${
                isFading ? 'opacity-0' : 'opacity-100'
              }`}
            />
          )}
          <img
            key={`${piece?.id}-${imageIndex}`}
            src={currentImageUrl}
            alt={piece?.title ?? label}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-[1600ms] ease-in-out motion-reduce:duration-0 ${
              previousPiece ? (isFading ? 'opacity-100' : 'opacity-0') : 'opacity-100'
            }`}
          />
        </div>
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

function RotatingGalleryTile({
  pieces,
  intervalMs,
  initialDelayMs = 0,
  initialIndex = 0,
  imageIndex = 0,
  label,
  className,
  linkLabel,
}: RotatingGalleryTileProps) {
  const [index, setIndex] = useState(() =>
    pieces.length > 0 ? initialIndex % pieces.length : 0,
  )
  const [previousPiece, setPreviousPiece] = useState<CatalogPiece>()
  const [isFading, setIsFading] = useState(false)
  const indexRef = useRef(index)
  const animationFrameRef = useRef<number | undefined>(undefined)
  const fadeTimeoutRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (pieces.length <= 1) {
      return
    }

    let intervalId: number | undefined
    const advance = () => {
      const currentIndex = indexRef.current
      const nextIndex = (currentIndex + 1) % pieces.length

      setPreviousPiece(pieces[currentIndex])
      setIsFading(false)
      indexRef.current = nextIndex
      setIndex(nextIndex)

      animationFrameRef.current = window.requestAnimationFrame(() => {
        setIsFading(true)
      })
      fadeTimeoutRef.current = window.setTimeout(() => {
        setPreviousPiece(undefined)
        setIsFading(false)
      }, FADE_DURATION_MS)
    }

    const startInterval = () => {
      intervalId = window.setInterval(advance, intervalMs)
    }

    if (initialDelayMs > 0) {
      const timeoutId = window.setTimeout(() => {
        advance()
        startInterval()
      }, initialDelayMs)

      return () => {
        window.clearTimeout(timeoutId)
        if (intervalId !== undefined) {
          window.clearInterval(intervalId)
        }
      }
    }

    startInterval()
    return () => window.clearInterval(intervalId)
  }, [initialDelayMs, intervalMs, pieces])

  useEffect(() => {
    return () => {
      if (animationFrameRef.current !== undefined) {
        window.cancelAnimationFrame(animationFrameRef.current)
      }
      if (fadeTimeoutRef.current !== undefined) {
        window.clearTimeout(fadeTimeoutRef.current)
      }
    }
  }, [])

  return (
    <GalleryTile
      piece={pieces[index]}
      previousPiece={previousPiece}
      isFading={isFading}
      imageIndex={imageIndex}
      label={label}
      className={className}
      linkLabel={linkLabel}
    />
  )
}

export function Gallery({ pieces }: { pieces: CatalogPiece[] }) {
  const collections = pieces.filter((piece) => piece.category === 'colecoes')
  const games = pieces.filter((piece) => piece.category === 'jogos')
  const plushies = pieces.filter((piece) =>
    [
      'boneca-dorminhoca-guarda-pijama-vintage',
      'ursinho-pelucia-soldadinho-vintage',
      'cachorrinho-pelucia-vintage-25-30',
      'cachorro-pelucia-vintage-35-40',
    ].includes(piece.id),
  )
  const teddyXylophone = pieces.find(
    (piece) => piece.id === 'brinquedo-puxar-teddy-xilofone-estrela',
  )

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
        <RotatingGalleryTile
          pieces={collections}
          intervalMs={5000}
          label="Coleções em destaque"
          linkLabel="Explorar Coleções"
          className="h-[420px] md:col-span-2 md:row-span-2 md:col-start-1 md:row-start-1 md:h-auto"
        />
        <RotatingGalleryTile
          pieces={games}
          intervalMs={7000}
          label="Jogos em destaque"
          linkLabel="Explorar Jogos"
          className="h-[240px] md:col-span-2 md:col-start-3 md:row-start-1 md:h-auto"
        />
        <GalleryTile
          piece={teddyXylophone}
          label="Teddy-xilofone"
          linkLabel="Ver Acervo"
          className="h-[240px] md:col-start-3 md:row-start-2 md:row-span-2 md:h-auto"
        />
        <RotatingGalleryTile
          pieces={plushies}
          intervalMs={3000}
          imageIndex={0}
          label="Pelúcias em destaque"
          linkLabel="Ver Pelúcias"
          className="order-1 h-[240px] md:order-none md:col-start-4 md:row-start-2 md:h-auto"
        />
        <GalleryTile
          imageUrl={manualConstrucaoUrl}
          label="Manuais e outros produtos"
          linkLabel="Ver Acervo"
          className="order-3 h-[240px] md:order-none md:col-span-2 md:col-start-1 md:row-start-3 md:h-auto"
        />
        <RotatingGalleryTile
          pieces={plushies}
          intervalMs={3000}
          initialDelayMs={1500}
          initialIndex={1}
          imageIndex={1}
          label="Pelúcias em destaque"
          linkLabel="Ver Pelúcias"
          className="order-2 h-[240px] md:order-none md:col-start-4 md:row-start-3 md:h-auto"
        />
      </div>
    </section>
  )
}
