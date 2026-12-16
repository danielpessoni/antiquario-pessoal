import { describe, expect, it } from 'vitest'
import { loadCatalogFromRaw, getCatalogPieces } from './catalog'
import { parseJsonWithComments, stripJsonComments } from './jsonc'
import { getStoreConfig } from './store'

describe('JSONC parser', () => {
  it('removes comments and trailing commas without changing comment-like strings', () => {
    const raw = `{
      // item comentado
      "description": "Link ref // lote /*A*/",
      "nested": {
        "active": true,
      },
      /* comentário de bloco */
    }`

    const parsed = parseJsonWithComments<{ description: string; nested: { active: boolean } }>(raw)

    expect(parsed.description).toBe('Link ref // lote /*A*/')
    expect(parsed.nested.active).toBe(true)
    expect(stripJsonComments(raw)).not.toContain('// item comentado')
  })
})

describe('catalog loader', () => {
  it('loads active items, normalizes images and records missing files', () => {
    const raw = `{
      // "id": "comentado"
      "items": [
        {
          "id": "apache",
          "title": "Apache",
          "description": "Peça de coleção",
          "image": "APACHE.JPEG",
          "category": "colecoes"
        },
        {
          "id": "ausente",
          "title": "Ausente",
          "description": "Imagem ainda não enviada",
          "images": ["nao-existe.jpeg"],
          "category": "colecoes"
        }
      ]
    }`

    const pieces = loadCatalogFromRaw(
      raw,
      { 'apache.jpeg': '/apache.jpeg' },
      new Set(['colecoes']),
    )

    expect(pieces).toHaveLength(2)
    expect(pieces[0].imageUrls).toEqual(['/apache.jpeg'])
    expect(pieces[0].missingImages).toEqual([])
    expect(pieces[1].missingImages).toEqual(['nao-existe.jpeg'])
  })

  it('skips entries missing required fields or a valid category', () => {
    const raw = `{
      "items": [
        { "title": "Sem id", "description": "Teste", "category": "colecoes" },
        { "id": "sem-titulo", "description": "Teste", "category": "colecoes" },
        { "id": "categoria-invalida", "title": "Teste", "description": "Teste", "category": "outro" }
      ]
    }`

    expect(loadCatalogFromRaw(raw, {}, new Set(['colecoes']))).toEqual([])
  })
})

describe('store and real catalog', () => {
  it('loads the configured store and four categories', () => {
    const config = getStoreConfig()

    expect(config.storeName).toBe('Acervo Particular')
    expect(config.whatsappNumber).toBeTruthy()
    expect(config.hero.title).toBeTruthy()
    expect(config.about.paragraphs.length).toBeGreaterThan(0)
    expect(config.footer.copyright).toBeTruthy()
    expect(config.categories).toHaveLength(4)
  })

  it('loads all 33 listed products with resolved images and intended categories', () => {
    const pieces = getCatalogPieces()

    expect(pieces).toHaveLength(33)
    expect(
      pieces.every(
        (piece) => piece.imageUrls.length > 0 && piece.missingImages.length === 0,
      ),
    ).toBe(true)
    expect(pieces.filter((piece) => piece.category === 'colecoes')).toHaveLength(2)
    expect(pieces.filter((piece) => piece.category === 'pecas-avulsas')).toHaveLength(25)
    expect(pieces.filter((piece) => piece.category === 'brinquedos-avulsos')).toHaveLength(3)
    expect(pieces.filter((piece) => piece.category === 'jogos')).toHaveLength(3)
  })
})
