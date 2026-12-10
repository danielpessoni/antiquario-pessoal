import { MessageCircle } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { CATEGORIES } from '../data/categories'
import { getStoreConfig } from '../data/store'
import { buildWhatsappUrl } from '../helpers/whatsapp'

export function Footer() {
  const store = getStoreConfig()
  const whatsappUrl = buildWhatsappUrl(
    'Oi, gostaria de saber mais sobre o acervo.',
    store.whatsappNumber,
  )

  return (
    <footer className="mt-16 bg-footer-bg text-surface-alt">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl font-bold text-white">
            {store.storeName}
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed opacity-80">
            {store.footer.description}
          </p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
            Categorias
          </p>
          <nav className="flex flex-col gap-2 text-sm">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to={`/products/category/${category.slug}`}
                className="opacity-80 hover:text-white"
              >
                {category.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
            Contato
          </p>
          <Link to="/about" className="block text-sm opacity-80 hover:text-white">
            Sobre o acervo
          </Link>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              WhatsApp
            </a>
          )}
        </div>
      </div>
      <div className="border-t border-white/20 py-5 text-center text-xs opacity-70">
        {store.footer.copyright}
      </div>
    </footer>
  )
}
