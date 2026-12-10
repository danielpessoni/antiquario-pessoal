import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import type { ReactNode } from 'react'
import type { CatalogPiece } from '../types/catalog'
import { BAG_STORAGE_KEY, CartProvider, useCart } from './CartContext'

const pieces: CatalogPiece[] = [
  {
    id: 'valid-id',
    title: 'Peça válida',
    description: 'Descrição',
    category: 'pecas-avulsas',
    imageUrls: [],
    missingImages: [],
  },
]

function wrapper({ children }: { children: ReactNode }) {
  return <CartProvider availablePieces={pieces}>{children}</CartProvider>
}

describe('CartContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('keeps a piece unique when added twice', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => {
      result.current.addItem('valid-id')
      result.current.addItem('valid-id')
    })

    expect(result.current.itemCount).toBe(1)
  })

  it('prunes stored IDs that are no longer in the catalog', () => {
    localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(['valid-id', 'sold-removed-id']))

    const { result } = renderHook(() => useCart(), { wrapper })

    expect(result.current.items.map((item) => item.id)).toEqual(['valid-id'])
  })

  it('toggles and clears the bag while persisting IDs', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => {
      result.current.toggleItem('valid-id')
    })
    expect(result.current.itemCount).toBe(1)
    expect(JSON.parse(localStorage.getItem(BAG_STORAGE_KEY) ?? '[]')).toEqual(['valid-id'])

    act(() => {
      result.current.toggleItem('valid-id')
      result.current.clearBag()
    })
    expect(result.current.itemCount).toBe(0)
    expect(JSON.parse(localStorage.getItem(BAG_STORAGE_KEY) ?? '[]')).toEqual([])
  })
})
