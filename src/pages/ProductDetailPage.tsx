import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ImagePlaceholder } from '../components/ImagePlaceholder'
import { useCart } from '../contexts/CartContext'
import { CATEGORIES, COMPLETENESS_LABELS } from '../data/categories'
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
          <div className="h-[420px] overflow-hidden rounded-2xl bg-background md:h-[560px]">
            {piece.imageUrls[activeImage] ? (
              <img
                src={piece.imageUrls[activeImage]}
                alt={piece.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <ImagePlaceholder
                label="Foto futura da peça"
                hint="Imagem não cadastrada"
                className="rounded-2xl"
              />
            )}
          </div>
          {piece.imageUrls.length > 1 && (
            <div className="mt-3 flex gap-3">
              {piece.imageUrls.map((url, index) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`h-20 w-20 overflow-hidden rounded-md border-2 ${
                    activeImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                  aria-label={`Mostrar imagem ${index + 1}`}
                >
                  <img src={url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:w-1/2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            {category?.label ?? piece.category}
          </p>
          {piece.completeness && (
            <span className="mt-3 inline-block rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-accent">
              {COMPLETENESS_LABELS[piece.completeness]}
            </span>
          )}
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
            {piece.completeness && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-text-tertiary">
                  Grau de completude
                </dt>
                <dd className="mt-1 font-semibold text-heading">
                  {COMPLETENESS_LABELS[piece.completeness]}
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
