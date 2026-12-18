import type { CatalogPiece } from '../types/catalog'
import { getStoreConfig } from '../data/store'

export function normalizeWhatsappNumber(raw?: string): string {
  const digits = (raw ?? '').replace(/\D/g, '')
  return digits.length >= 10 ? digits : ''
}

export function isWhatsappConfigured(raw?: string): boolean {
  return normalizeWhatsappNumber(raw).length > 0
}

export function buildSinglePieceMessage(
  piece: Pick<CatalogPiece, 'title'>,
  pieceUrl?: string,
): string {
  const urlSuffix = pieceUrl ? ` (${pieceUrl})` : ''
  return `Oi, me interessei no produto ${piece.title}${urlSuffix}. Podemos negociá-lo?`
}

export function buildBagMessage(
  pieces: Array<Pick<CatalogPiece, 'title'>>,
): string {
  if (pieces.length === 1) {
    return `Oi, me interessei no produto ${pieces[0].title}. Podemos negociá-lo?`
  }

  const titles = pieces.map((piece) => `• ${piece.title};`).join('\n')
  return `Oi, me interessei por este(s) produto(s):\n${titles}\n\nPodemos negociar?`
}

export function buildWhatsappUrl(message: string, rawPhone?: string): string | null {
  const raw = rawPhone === undefined ? getStoreConfig().whatsappNumber : rawPhone
  const phone = normalizeWhatsappNumber(raw)

  if (!phone) {
    return null
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
