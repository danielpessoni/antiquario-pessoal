import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ReactNode } from 'react'
import type { CatalogPiece } from '../types/catalog'
import { BAG_STORAGE_KEY, CartProvider, useCart } from '../contexts/CartContext'
import { CartDrawer } from './CartDrawer'

const storeState = vi.hoisted(() => ({
  whatsappNumber: '55 999999999',
  categories: [
    {
      slug: 'pecas-avulsas',
      label: 'Peças Avulsas',
      shortLabel: 'Peças avulsas',
      description: 'Peças individuais',
    },
  ],
}))

vi.mock('../data/store', () => ({
  getStoreConfig: () => ({
    whatsappNumber: storeState.whatsappNumber,
    categories: storeState.categories,
  }),
}))

vi.mock('@tanstack/react-router', () => ({
  Link: ({
    to,
    children,
    ...props
  }: {
    to: string
    children: ReactNode
  }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}))

const pieces: CatalogPiece[] = [
  {
    id: 'piece-one',
    title: 'Peça Um',
    description: 'Descrição um',
    category: 'pecas-avulsas',
    imageUrls: [],
    missingImages: [],
  },
  {
    id: 'piece-two',
    title: 'Peça Dois',
    description: 'Descrição dois',
    category: 'pecas-avulsas',
    imageUrls: [],
    missingImages: [],
  },
]

function TestApp() {
  const { openBag } = useCart()
  return (
    <>
      <button type="button" onClick={openBag}>
        Abrir sacola
      </button>
      <CartDrawer />
    </>
  )
}

function renderDrawer() {
  return render(
    <CartProvider availablePieces={pieces}>
      <TestApp />
    </CartProvider>,
  )
}

describe('CartDrawer', () => {
  beforeEach(() => {
    localStorage.clear()
    storeState.whatsappNumber = '55 999999999'
  })

  it('is hidden when closed and opens with two selected pieces', () => {
    localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(['piece-one', 'piece-two']))
    renderDrawer()

    expect(screen.getByRole('dialog', { hidden: true })).toHaveAttribute(
      'aria-hidden',
      'true',
    )

    fireEvent.click(screen.getByRole('button', { name: 'Abrir sacola' }))

    expect(screen.getByText('Peça Um')).toBeInTheDocument()
    expect(screen.getByText('Peça Dois')).toBeInTheDocument()
    expect(screen.getByText('2 peças selecionadas')).toBeInTheDocument()
    expect(screen.queryByText(/R\$/)).not.toBeInTheDocument()

    const whatsappLink = screen.getByRole('link', { name: /Enviar Lista no WhatsApp/i })
    expect(whatsappLink).toHaveAttribute('href', expect.stringContaining('wa.me/55999999999'))
    expect(whatsappLink).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent('Peça Um')),
    )
  })

  it('removes a piece and explains when WhatsApp is not configured', () => {
    localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(['piece-one', 'piece-two']))
    storeState.whatsappNumber = ''
    renderDrawer()

    fireEvent.click(screen.getByRole('button', { name: 'Abrir sacola' }))
    fireEvent.click(screen.getByRole('button', { name: 'Remover Peça Um' }))

    expect(screen.queryByText('Peça Um')).not.toBeInTheDocument()
    expect(screen.getByText(/número do WhatsApp não está configurado/i)).toBeInTheDocument()
  })
})
