import { describe, expect, it } from 'vitest'
import {
  buildBagMessage,
  buildSinglePieceMessage,
  buildWhatsappUrl,
  normalizeWhatsappNumber,
} from './whatsapp'

describe('WhatsApp helpers', () => {
  it('normalizes valid numbers and rejects short values', () => {
    expect(normalizeWhatsappNumber('+55 (11) 99999-8888')).toBe('5511999998888')
    expect(normalizeWhatsappNumber('999999999')).toBe('')
    expect(normalizeWhatsappNumber('')).toBe('')
  })

  it('formats one and multiple bag messages without prices', () => {
    const single = buildBagMessage([{ title: 'Peça X' }])
    const multiple = buildBagMessage([
      { title: 'Peça X' },
      { title: 'Peça Y' },
      { title: 'Peça Z' },
    ])

    expect(single).toBe('Oi, me interessei no produto Peça X. Podemos negociá-lo?')
    expect(multiple).toBe(
      'Oi, me interessei nos produtos Peça X, Peça Y, Peça Z. Podemos negociá-los?',
    )
    expect(single).not.toContain('R$')
    expect(multiple).not.toContain('R$')
  })

  it('formats a single-piece message with an optional URL', () => {
    expect(
      buildSinglePieceMessage(
        { title: 'Peça X' },
        'https://example.com/products/peca-x',
      ),
    ).toBe(
      'Oi, me interessei no produto Peça X (https://example.com/products/peca-x). Podemos negociá-lo?',
    )
  })

  it('returns null for invalid phones and an encoded URL for valid phones', () => {
    expect(buildWhatsappUrl('Olá', '999999999')).toBeNull()
    expect(buildWhatsappUrl('Olá!', '+55 (11) 99999-8888')).toBe(
      'https://wa.me/5511999998888?text=Ol%C3%A1!',
    )
  })
})
