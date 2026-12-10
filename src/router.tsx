import { useEffect, useState } from 'react'
import type { RouterHistory } from '@tanstack/history'
import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
  useRouterState,
} from '@tanstack/react-router'
import { CartDrawer } from './components/CartDrawer'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { MenuMobile } from './components/MenuMobile'
import { CartProvider } from './contexts/CartContext'
import { AboutPage } from './pages/AboutPage'
import { CatalogPage } from './pages/CatalogPage'
import { HomePage } from './pages/HomePage'
import { ProductDetailPage } from './pages/ProductDetailPage'

function NotFoundPage() {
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

function RootComponent() {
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

const rootRoute = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFoundPage,
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'products',
  component: CatalogPage,
})

const categoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'products/category/$category',
  component: function CategoryRoute() {
    const { category } = categoryRoute.useParams()
    return <CatalogPage categorySlug={category} />
  },
})

const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'products/$productId',
  component: function ProductDetailRoute() {
    const { productId } = productDetailRoute.useParams()
    return <ProductDetailPage productId={productId} />
  },
})

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'about',
  component: AboutPage,
})

const routeTree = rootRoute.addChildren([
  homeRoute,
  productsRoute,
  categoryRoute,
  productDetailRoute,
  aboutRoute,
])

export function createAppRouter(history?: RouterHistory) {
  return createRouter({
    routeTree,
    history,
  })
}
