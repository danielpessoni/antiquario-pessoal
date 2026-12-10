import { Link } from '@tanstack/react-router'
import { Trash2, X } from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import { CATEGORIES, COMPLETENESS_LABELS } from '../data/categories'
import { getStoreConfig } from '../data/store'
import {
  buildBagMessage,
  buildWhatsappUrl,
} from '../helpers/whatsapp'
import { ImagePlaceholder } from './ImagePlaceholder'

export function CartDrawer() {
  const {
    items,
    itemCount,
    isOpen,
    closeBag,
    removeItem,
    clearBag,
  } = useCart()
  const whatsappNumber = getStoreConfig().whatsappNumber
  const whatsappUrl = buildWhatsappUrl(
    buildBagMessage(items),
    whatsappNumber,
  )
  const itemCountLabel =
    itemCount === 1 ? '1 peça selecionada' : `${itemCount} peças selecionadas`

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/70"
        onClick={closeBag}
        aria-label="Fechar sacola"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Sacola de Interesse"
        aria-hidden={!isOpen}
        className={`absolute inset-y-0 right-0 flex w-80 flex-col bg-background shadow-xl transition-transform duration-300 md:w-[400px] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-heading">
              Sacola de Interesse
            </h2>
            <p className="text-sm text-text-tertiary">{itemCountLabel}</p>
          </div>
          <button
            type="button"
            onClick={closeBag}
            className="grid h-10 w-10 place-items-center rounded-full border border-border"
            aria-label="Fechar sacola"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-surface p-6 text-center">
              <p className="font-display text-xl font-semibold text-heading">
                Sua sacola está vazia
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                Adicione peças do acervo para montar uma lista de interesse.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((piece) => {
                const category = CATEGORIES.find(
                  (candidate) => candidate.slug === piece.category,
                )
                const completeness =
                  piece.completeness !== undefined
                    ? COMPLETENESS_LABELS[piece.completeness]
                    : undefined

                return (
                  <article
                    key={piece.id}
                    className="flex gap-3 rounded-2xl border border-border p-3"
                  >
                    <Link
                      to={`/products/${piece.id}`}
                      onClick={closeBag}
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-md"
                    >
                      {piece.imageUrls[0] ? (
                        <img
                          src={piece.imageUrls[0]}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <ImagePlaceholder
                          label="Foto futura"
                          hint="Imagem não cadastrada"
                          className="min-h-0 rounded-md"
                        />
                      )}
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/products/${piece.id}`}
                        onClick={closeBag}
                        className="font-semibold text-heading hover:text-accent"
                      >
                        {piece.title}
                      </Link>
                      <p className="mt-1 text-xs text-text-tertiary">
                        {category?.label ?? piece.category}
                      </p>
                      {(piece.collectionName || completeness) && (
                        <p className="mt-1 text-xs text-text-secondary">
                          {[piece.collectionName, completeness]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(piece.id)}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-text-tertiary hover:bg-surface-alt hover:text-error"
                      aria-label={`Remover ${piece.title}`}
                    >
                      <X aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </article>
                )
              })}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-border p-5">
            <button
              type="button"
              onClick={clearBag}
              className="mb-4 flex items-center gap-2 text-sm text-text-tertiary hover:text-error"
            >
              <Trash2 aria-hidden="true" className="h-4 w-4" />
              Limpar sacola
            </button>
            <p className="mb-4 text-xs leading-relaxed text-text-secondary">
              Valores e condições de envio/retirada são combinados na conversa.
            </p>
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center rounded-md bg-whatsapp px-4 py-3 font-semibold text-white hover:bg-whatsapp-hover"
              >
                Enviar Lista no WhatsApp
              </a>
            ) : (
              <p
                role="alert"
                className="rounded-md border border-error/30 bg-error/10 p-3 text-sm text-error"
              >
                O número do WhatsApp não está configurado. Atualize o telefone
                fictício em src/config/store.json.
              </p>
            )}
          </footer>
        )}
      </aside>
    </div>
  )
}
