import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(__dirname, '../..')

describe('project foundation', () => {
  it('defines Vercel SPA rewrite to index.html', () => {
    const vercelPath = resolve(root, 'vercel.json')
    expect(existsSync(vercelPath)).toBe(true)
    const config = JSON.parse(readFileSync(vercelPath, 'utf-8'))
    expect(config.rewrites).toContainEqual({
      source: '/(.*)',
      destination: '/index.html',
    })
  })

  it('defines classic antiquário tokens and typography in globals.css', () => {
    const css = readFileSync(resolve(root, 'src/styles/globals.css'), 'utf-8')
    expect(css).toContain('--color-surface: #F4EFE6')
    expect(css).toContain('--color-primary: #2F4538')
    expect(css).toContain('--color-accent: #9A6B2F')
    expect(css).toContain('--color-whatsapp: #1F7A4C')
    expect(css).toContain('--font-display:')
    expect(css).toContain('@utility container')
  })
})
