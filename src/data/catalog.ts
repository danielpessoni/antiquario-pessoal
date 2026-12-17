import type { CatalogItemInput, CatalogPiece } from '../types/catalog'
import rawCatalog from '../products/catalog.json?raw'
import { CATEGORIES } from './categories'
import { parseJsonWithComments } from './jsonc'

const imageModules = import.meta.glob(
  '../products/images/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' },
) as Record<string, string>

interface CatalogFile {
  items?: unknown[]
}

function buildImageMap(): Record<string, string> {
  return Object.fromEntries(
    Object.entries(imageModules).map(([path, url]) => {
      const filename = path.split('/').pop()?.toLowerCase() ?? ''
      return [filename, url]
    }),
  )
}

function isCatalogItemInput(value: unknown): value is CatalogItemInput {
  if (!value || typeof value !== 'object') {
    return false
  }

  const item = value as Record<string, unknown>
  return (
    typeof item.id === 'string' &&
    item.id.trim().length > 0 &&
    typeof item.title === 'string' &&
    item.title.trim().length > 0 &&
    typeof item.shortDescription === 'string' &&
    item.shortDescription.trim().length > 0 &&
    typeof item.description === 'string' &&
    typeof item.category === 'string'
  )
}

export function resolveProductImages(
  filenames: string[],
  imageMap: Record<string, string>,
): { imageUrls: string[]; missingImages: string[] } {
  const normalizedMap = Object.fromEntries(
    Object.entries(imageMap).map(([filename, url]) => [filename.toLowerCase(), url]),
  )
  const imageUrls: string[] = []
  const missingImages: string[] = []

  for (const filename of filenames) {
    const url = normalizedMap[filename.toLowerCase()]
    if (url) {
      imageUrls.push(url)
    } else {
      missingImages.push(filename)
    }
  }

  return { imageUrls, missingImages }
}

export function loadCatalogFromRaw(
  raw: string,
  imageMap: Record<string, string>,
  validCategories?: Set<string>,
): CatalogPiece[] {
  const parsed = parseJsonWithComments<CatalogFile | unknown[]>(raw)
  const rawItems = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === 'object' && 'items' in parsed
      ? (parsed.items ?? [])
      : []
  const allowedCategories =
    validCategories ?? new Set(CATEGORIES.map((category) => category.slug))

  return rawItems.flatMap((value) => {
    if (!isCatalogItemInput(value) || !allowedCategories.has(value.category)) {
      if (import.meta.env.DEV && import.meta.env.MODE !== 'test') {
        console.warn('Item inválido ignorado no catálogo.')
      }
      return []
    }

    const filenames = Array.isArray(value.images)
      ? value.images
      : typeof value.image === 'string'
        ? [value.image]
        : []
    const resolved = resolveProductImages(filenames, imageMap)

    return [
      {
        ...value,
        imageUrls: resolved.imageUrls,
        missingImages: resolved.missingImages,
      },
    ]
  })
}

export function getCatalogPieces(): CatalogPiece[] {
  return loadCatalogFromRaw(rawCatalog, buildImageMap())
}

export function getPieceById(id: string): CatalogPiece | undefined {
  return getCatalogPieces().find((piece) => piece.id === id)
}

export function getPiecesByCategory(category: string): CatalogPiece[] {
  return getCatalogPieces().filter((piece) => piece.category === category)
}
