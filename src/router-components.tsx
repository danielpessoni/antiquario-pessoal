import { useEffect, useState } from 'react'
import { Outlet, useRouterState } from '@tanstack/react-router'
import { CartDrawer } from './components/CartDrawer'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { MenuMobile } from './components/MenuMobile'
import { CartProvider } from './contexts/CartContext'

export function NotFoundPage() {
  return (
    <section className="container pt-32">
      <div className="mx-auto max-w-xl rounded-2xl bg-background p-8 text-center shadow-md">
        <h1 className="font-display text-4xl font-bold text-heading">
          Página não encontrada
        </h1>
        <p className="mt-3 text-text-secondary">
          O endereço solicitado não existe neste acervo.
        </p>
      </div>
    </section>
  )
}

export function RootComponent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useRouterState({ select: (state) => state.location.href })

  useEffect(() => {
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [location])

  return (
    <CartProvider>
      <Header onOpenMobileMenu={() => setIsMenuOpen(true)} />
      <MenuMobile isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <main>
        <Outlet />
      </main>
      <CartDrawer />
      <Footer />
    </CartProvider>
  )
}
