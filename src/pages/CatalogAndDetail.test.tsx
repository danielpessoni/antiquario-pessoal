import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createMemoryHistory } from '@tanstack/react-router'
import { RouterProvider } from '@tanstack/react-router'
import { describe, expect, it } from 'vitest'
import { createAppRouter } from '../router'

async function renderAt(path: string) {
  cleanup()
  const history = createMemoryHistory({ initialEntries: [path] })
  const router = createAppRouter(history)
  await router.load()
  render(<RouterProvider router={router} />)
  return router
}

describe('catalog and piece detail routes', () => {
  it('renders all seven pieces and filters by category', async () => {
    await renderAt('/products')

    expect(screen.getByText('Peça Apache')).toBeInTheDocument()
    expect(screen.getByText('Coleção Apache Completa')).toBeInTheDocument()
    expect(screen.getByText('Coleção Disney — Edição Grande')).toBeInTheDocument()
    expect(screen.getByText('Coleção Disney — Edição Média')).toBeInTheDocument()
    expect(screen.getByText('Coleção Olimpíadas Pepsi')).toBeInTheDocument()
    expect(screen.getByText('Boneco Donald')).toBeInTheDocument()
    expect(screen.getByText('Crachá das Olimpíadas')).toBeInTheDocument()
    expect(screen.queryByText(/R\$/)).not.toBeInTheDocument()

    await renderAt('/products/category/colecoes-completas')

    expect(screen.getByText('Coleção Apache Completa')).toBeInTheDocument()
    expect(screen.getByText('Coleção Disney — Edição Grande')).toBeInTheDocument()
    expect(screen.queryByText('Peça Apache')).not.toBeInTheDocument()
  })

  it('shows a Portuguese fallback for invalid categories', async () => {
    await renderAt('/products/category/invalida')

    expect(screen.getByText(/Categoria não encontrada/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Voltar ao acervo/i })).toHaveAttribute(
      'href',
      '/products',
    )

    await renderAt('/products/category/toString')

    expect(screen.getByText(/Categoria não encontrada/i)).toBeInTheDocument()
  })

  it('renders detail commercial fields and updates the bag', async () => {
    await renderAt('/products/colecao-apache')

    expect(screen.getByRole('heading', { name: 'Coleção Apache Completa' })).toBeInTheDocument()
    expect(screen.getByText('Boa conservação geral')).toBeInTheDocument()
    expect(screen.getAllByText('Completo')).toHaveLength(2)
    expect(screen.getByText('Anos 1980')).toBeInTheDocument()
    expect(screen.getByText('Apache')).toBeInTheDocument()

    const whatsappLink = screen.getByRole('link', {
      name: /Tenho interesse — Chamar no WhatsApp/i,
    })
    expect(whatsappLink).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent('Coleção Apache Completa')),
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Adicionar à Sacola de Interesse' }),
    )

    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: 'Abrir sacola com 1 peça(s)' }),
      ).toBeInTheDocument(),
    )
  })

  it('shows a Portuguese not-found view for an unknown piece', async () => {
    await renderAt('/products/nao-existe')

    expect(screen.getByText(/Peça não encontrada/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Voltar ao acervo/i })).toHaveAttribute(
      'href',
      '/products',
    )
  })
})
