import { MessageCircle, X } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { CATEGORIES } from '../data/categories'
import { getStoreConfig } from '../data/store'
import { buildWhatsappUrl } from '../helpers/whatsapp'

export function MenuMobile({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const whatsappUrl = buildWhatsappUrl(
    'Oi, gostaria de saber mais sobre o acervo.',
    getStoreConfig().whatsappNumber,
  )

  return (
    <div
      className={`fixed inset-0 z-40 transition-opacity duration-300 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
        aria-label="Fechar menu"
      />
      <aside
        className={`absolute inset-y-0 left-0 w-[88%] max-w-sm bg-background p-5 shadow-xl transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="font-display text-2xl font-bold text-heading">
            Acervo Particular
          </span>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full border border-border"
            aria-label="Fechar menu"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-2" aria-label="Menu mobile">
          <Link
            to="/products"
            onClick={onClose}
            className="rounded-md px-3 py-3 text-lg font-semibold hover:bg-surface-alt"
          >
            Acervo completo
          </Link>
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/products/category/${category.slug}`}
              onClick={onClose}
              className="rounded-md px-3 py-3 hover:bg-surface-alt"
            >
              {category.label}
            </Link>
          ))}
          <Link
            to="/about"
            onClick={onClose}
            className="rounded-md px-3 py-3 hover:bg-surface-alt"
          >
            Sobre o acervo
          </Link>
        </nav>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 flex items-center justify-center gap-2 rounded-md bg-whatsapp px-4 py-3 font-semibold text-white hover:bg-whatsapp-hover"
          >
            <MessageCircle aria-hidden="true" className="h-5 w-5" />
            Falar no WhatsApp
          </a>
        )}
      </aside>
    </div>
  )
}
