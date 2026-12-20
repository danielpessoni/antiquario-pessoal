import { Heart, Menu } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { CATEGORIES } from '../data/categories'
import { useCart } from '../contexts/CartContext'

export function Header({ onOpenMobileMenu }: { onOpenMobileMenu: () => void }) {
  const { itemCount, openBag } = useCart()

  return (
    <header className="fixed inset-x-0 top-0 z-20 px-3 pt-3 md:px-6 md:pt-5">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between rounded-2xl bg-background/95 px-4 py-3 shadow-md backdrop-blur md:px-7">
        <Link
          to="/"
          className="font-display text-xl font-bold text-heading md:text-2xl"
          aria-label="Ir para a página inicial"
        >
          Acervo Particular
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Navegação principal">
          <Link to="/products" className="text-sm font-medium hover:text-accent">
            Acervo
          </Link>
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/products/category/${category.slug}`}
              className="text-sm font-medium hover:text-accent"
            >
              {category.shortLabel}
            </Link>
          ))}
          <Link to="/about" className="text-sm font-medium hover:text-accent">
            Sobre
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openBag}
            className="relative grid h-10 w-10 place-items-center rounded-full border border-border text-heading hover:bg-surface-alt"
            aria-label={`Abrir lista de interesse com ${itemCount} peça(s)`}
          >
            <Heart aria-hidden="true" className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-error px-1 text-xs font-bold text-white">
                {itemCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="grid h-10 w-10 place-items-center rounded-full border border-border text-heading hover:bg-surface-alt lg:hidden"
            aria-label="Abrir menu"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
