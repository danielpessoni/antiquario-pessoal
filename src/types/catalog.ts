export type CategorySlug = string

export type CompletenessLevel = 'completo' | 'quase-completo' | 'poucas-pecas'

export interface CatalogItemInput {
  id: string
  title: string
  description: string
  images?: string[]
  image?: string
  category: CategorySlug
  condition?: string
  completeness?: CompletenessLevel
  era?: string
  collectionName?: string
}

export interface CatalogPiece extends CatalogItemInput {
  imageUrls: string[]
  missingImages: string[]
}

export interface CategoryInfo {
  slug: CategorySlug
  label: string
  shortLabel: string
  description: string
}

export interface StoreConfig {
  storeName: string
  tagline: string
  whatsappNumber: string
  hero: {
    eyebrow: string
    title: string
    subtitle: string
  }
  about: {
    title: string
    paragraphs: string[]
  }
  footer: {
    description: string
    copyright: string
  }
  categories: CategoryInfo[]
}
