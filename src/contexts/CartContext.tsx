import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import type { CatalogPiece } from '../types/catalog'
import { getCatalogPieces } from '../data/catalog'

export const BAG_STORAGE_KEY = '@Acervo:bag'

interface CartContextValue {
  items: CatalogPiece[]
  itemCount: number
  isOpen: boolean
  openBag: () => void
  closeBag: () => void
  hasItem: (id: string) => boolean
  addItem: (id: string) => void
  removeItem: (id: string) => void
  toggleItem: (id: string) => void
  clearBag: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function readStoredIds(availablePieces: CatalogPiece[]): string[] {
  try {
    const stored = JSON.parse(localStorage.getItem(BAG_STORAGE_KEY) ?? '[]') as unknown
    if (!Array.isArray(stored)) {
      return []
    }

    const availableIds = new Set(availablePieces.map((piece) => piece.id))
    return [...new Set(stored.filter((id): id is string => typeof id === 'string'))].filter(
      (id) => availableIds.has(id),
    )
  } catch {
    return []
  }
}

export function CartProvider({
  children,
  availablePieces,
}: {
  children: ReactNode
  availablePieces?: CatalogPiece[]
}) {
  const catalogPieces = availablePieces ?? getCatalogPieces()
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    readStoredIds(catalogPieces),
  )
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(selectedIds))
    } catch {
      // The bag remains usable in memory when localStorage is unavailable.
    }
  }, [selectedIds])

  const items = useMemo(
    () => catalogPieces.filter((piece) => selectedIds.includes(piece.id)),
    [catalogPieces, selectedIds],
  )

  const hasItem = (id: string) => selectedIds.includes(id)

  const addItem = (id: string) => {
    if (!catalogPieces.some((piece) => piece.id === id)) {
      return
    }
    setSelectedIds((current) => (current.includes(id) ? current : [...current, id]))
  }

  const removeItem = (id: string) => {
    setSelectedIds((current) => current.filter((currentId) => currentId !== id))
  }

  const toggleItem = (id: string) => {
    if (!catalogPieces.some((piece) => piece.id === id)) {
      return
    }
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((currentId) => currentId !== id)
        : [...current, id],
    )
  }

  const clearBag = () => setSelectedIds([])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: items.length,
      isOpen,
      openBag: () => setIsOpen(true),
      closeBag: () => setIsOpen(false),
      hasItem,
      addItem,
      removeItem,
      toggleItem,
      clearBag,
    }),
    [items, isOpen, selectedIds],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart deve ser usado dentro de CartProvider.')
  }
  return context
}
