import type { RouterHistory } from '@tanstack/history'
import {
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import { AboutPage } from './pages/AboutPage'
import { CatalogPage } from './pages/CatalogPage'
import { HomePage } from './pages/HomePage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { NotFoundPage, RootComponent } from './router-components'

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
    return <ProductDetailPage key={productId} productId={productId} />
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
