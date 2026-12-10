import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { ReactNode } from 'react'
import { getStoreConfig } from '../data/store'
import { HomePage } from './HomePage'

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

describe('HomePage', () => {
  it('renders the hero, all categories and editorial placeholders', () => {
    render(<HomePage />)

    const store = getStoreConfig()
    expect(
      screen.getByRole('heading', { name: store.hero.title }),
    ).toBeInTheDocument()

    expect(screen.getByRole('link', { name: 'Explorar Acervo' })).toHaveAttribute(
      'href',
      '/products',
    )
    expect(screen.getByRole('link', { name: 'Sobre o Acervo' })).toHaveAttribute(
      'href',
      '/about',
    )

    for (const category of store.categories) {
      expect(
        screen.getByRole('link', { name: new RegExp(category.label, 'i') }),
      ).toHaveAttribute('href', `/products/category/${category.slug}`)
    }

    expect(screen.getAllByRole('img', { name: /Foto futura/i }).length).toBeGreaterThan(0)
    expect(screen.queryByText(/R\$/)).not.toBeInTheDocument()
  })
})
