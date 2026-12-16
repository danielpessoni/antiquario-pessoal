import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { ImagePlaceholder } from '../components/ImagePlaceholder'
import { useCart } from '../contexts/CartContext'
import { CATEGORIES } from '../data/categories'
import { getPieceById } from '../data/catalog'
import { getStoreConfig } from '../data/store'
import {
  buildSinglePieceMessage,
  buildWhatsappUrl,
} from '../helpers/whatsapp'

export function ProductDetailPage({ productId }: { productId: string }) {
  const piece = getPieceById(productId)
  const { hasItem, toggleItem, openBag } = useCart()
  const [activeImage, setActiveImage] = useState(0)

  if (!piece) {
    return (
      <section className="container pt-32">
        <div className="mx-auto max-w-xl rounded-2xl bg-background p-8 text-center shadow-md">
          <h1 className="font-display text-4xl font-bold text-heading">
            Peça não encontrada
          </h1>
          <p className="mt-3 text-text-secondary">
            Esta peça não está mais disponível no catálogo.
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

  const category = CATEGORIES.find((item) => item.slug === piece.category)
  const selected = hasItem(piece.id)
  const pieceUrl = `${window.location.origin}/products/${piece.id}`
  const whatsappUrl = buildWhatsappUrl(
    buildSinglePieceMessage(piece, pieceUrl),
    getStoreConfig().whatsappNumber,
  )

  const handleBagAction = () => {
    if (selected) {
      openBag()
    } else {
      toggleItem(piece.id)
    }
  }

  return (
    <section className="container pt-32">
      <nav className="mb-6 text-sm text-text-tertiary" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-accent">
          Início
        </Link>
        {' / '}
        <Link to="/products" className="hover:text-accent">
          Acervo
        </Link>
        {' / '}
        <span>{piece.title}</span>
      </nav>

      <div className="flex flex-col gap-10 lg:flex-row">
        <div className="lg:w-1/2">
          <div className="relative h-[420px] overflow-hidden rounded-2xl bg-surface-alt md:h-[560px]">
            {piece.imageUrls[activeImage] ? (
              <img
                src={piece.imageUrls[activeImage]}
                alt={piece.title}
                className="h-full w-full object-contain"
              />
            ) : (
              <ImagePlaceholder
                label="Foto futura da peça"
                hint="Imagem não cadastrada"
                className="rounded-2xl"
              />
            )}
            {piece.imageUrls.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage(
                      (current) =>
                        (current - 1 + piece.imageUrls.length) %
                        piece.imageUrls.length,
                    )
                  }
                  className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-heading shadow-md transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  aria-label="Imagem anterior"
                >
                  <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage(
                      (current) => (current + 1) % piece.imageUrls.length,
                    )
                  }
                  className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-heading shadow-md transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  aria-label="Próxima imagem"
                >
                  <ChevronRight aria-hidden="true" className="h-5 w-5" />
                </button>
                <div
                  aria-live="polite"
                  aria-atomic="true"
                  className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-sm font-medium text-white shadow"
                >
                  {activeImage + 1} / {piece.imageUrls.length}
                </div>
              </>
            )}
          </div>
          {piece.imageUrls.length > 1 && (
            <div className="mt-3 flex gap-3">
              {piece.imageUrls.map((url, index) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`h-20 w-20 overflow-hidden rounded-md border-2 bg-surface-alt ${
                    activeImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                  aria-label={`Mostrar imagem ${index + 1}`}
                >
                  <img src={url} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:w-1/2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            {category?.label ?? piece.category}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-heading md:text-5xl">
            {piece.title}
          </h1>

          <dl className="mt-8 grid gap-4 rounded-2xl bg-background p-5 shadow-sm">
            {piece.collectionName && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-text-tertiary">
                  Coleção
                </dt>
                <dd className="mt-1 font-semibold text-heading">
                  {piece.collectionName}
                </dd>
              </div>
            )}
            {piece.condition && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-text-tertiary">
                  Estado de conservação
                </dt>
                <dd className="mt-1 font-semibold text-heading">{piece.condition}</dd>
              </div>
            )}
            {piece.era && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-text-tertiary">
                  Época aproximada
                </dt>
                <dd className="mt-1 font-semibold text-heading">{piece.era}</dd>
              </div>
            )}
          </dl>

          <p className="mt-8 text-base leading-relaxed text-text-secondary">
            {piece.description}
          </p>
          <p className="mt-5 rounded-md bg-surface-alt p-4 text-sm text-text-secondary">
            Peça disponível para negociação direta — valores e condições de retirada
            ou envio são combinados pelo WhatsApp.
          </p>

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex w-full items-center justify-center rounded-md bg-whatsapp px-5 py-3 font-semibold text-white hover:bg-whatsapp-hover"
            >
              Tenho interesse — Chamar no WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={handleBagAction}
            className="mt-3 w-full rounded-md border border-primary px-5 py-3 font-semibold text-primary hover:bg-primary hover:text-white"
          >
            {selected
              ? 'Na sacola — Abrir sacola'
              : 'Adicionar à Sacola de Interesse'}
          </button>
        </div>
      </div>
    </section>
  )
}
