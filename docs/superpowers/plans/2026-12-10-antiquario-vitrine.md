# Vitrine de Acervo Particular (Antiquário) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir a vitrine estática completa de um acervo particular de antiguidades/colecionáveis sem backend e sem preços, permitindo que antiquários consultem detalhes comerciais das peças, montem uma Sacola de Interesse persistida localmente e enviem uma lista consolidada para o WhatsApp do proprietário, com catálogo e dados da loja gerenciados exclusivamente por JSONs (`src/config/store.json`, `src/products/catalog.json`) e `src/products/images/`.

**Architecture:** Aplicação SPA em React 19 + TypeScript + Tailwind CSS v4 com roteamento code-based via TanStack Router (`/`, `/products`, `/products/category/$category`, `/products/$productId`, `/about`) e rewrite SPA na Vercel (`vercel.json`). O catálogo é lido como texto bruto (`catalog.json?raw`), sanitizado contra comentários `//` e `/* */` para permitir comentar peças vendidas, e ligado automaticamente às imagens em `src/products/images/` via `import.meta.glob`. A Sacola de Interesse usa React Context + `localStorage` (`@Acervo:bag`) tratando cada peça como item único e delegando a montagem de links `wa.me` a um helper dedicado.

**Tech Stack:** Vite 8, React 19, TypeScript 6 (`erasableSyntaxOnly`, `verbatimModuleSyntax`), Tailwind CSS v4, `@tanstack/react-router`, `lucide-react`, Vitest + Testing Library (`jsdom`).

**Spec:** [docs/superpowers/specs/2026-12-10-antiquario-vitrine-design.md](../specs/2026-12-10-antiquario-vitrine-design.md) e [DESIGN.md](../../../DESIGN.md)

## Global Constraints

- Zero preços, descontos, parcelamentos ou placeholders monetários em qualquer tela ou mensagem.
- Sem backend, login, cadastro, CPF, newsletter, cálculo de CEP/frete, CNPJ, dimensões físicas, cidade/UF ou campo `status`.
- 4 categorias configuráveis em `src/config/store.json` (padrão deste acervo: `colecoes-completas` "Coleções Completas", `colecoes-incompletas` "Coleções Incompletas", `brinquedos-avulsos` "Brinquedos Avulsos" e `pecas-avulsas` "Peças Avulsas").
- Gerenciamento do template apenas editando `src/config/store.json`, `src/products/catalog.json` + arquivos em `src/products/images/` (sem `.env`); áreas editoriais sem foto real usam mockups visuais indicando imagem futura.
- Todo texto visível, navegação, badges, erros e mensagens de WhatsApp em português (`pt-BR`).
- TypeScript com `verbatimModuleSyntax: true` (usar `import type`) e `erasableSyntaxOnly: true` (sem `enum` ou parameter properties).
- Hospedagem alvo na Vercel na raiz (`/`) com `vercel.json`.

## Review Focus

- `//` ou `/* */` dentro de strings no `catalog.json` (ex.: descrições com barras ou URLs) não podem ser removidos pelo parser de comentários.
- IDs salvos em `@Acervo:bag` no `localStorage` que foram removidos ou comentados no `catalog.json` devem ser filtrados automaticamente da sacola e da mensagem de WhatsApp.
- Nomes de arquivos de imagem no `catalog.json` com caixa diferente (`.JPEG` vs `.jpeg`) ou ausentes em `src/products/images/` não podem quebrar o carregamento do catálogo.
- `whatsappNumber` em `src/config/store.json` ausente ou formatado com `+`, espaços ou parênteses deve ser normalizado para dígitos e nunca gerar link quebrado (`wa.me/undefined`).
- Acesso direto a rotas inválidas (`/products/id-inexistente` ou `/products/category/invalida`) deve exibir fallback amigável em português com retorno ao acervo.

---

### Task 1: Foundation, Design Tokens, Test Harness & Vercel Config

**Files:**
- Modify: `package.json`
- Modify: `index.html`
- Modify: `src/styles/globals.css`
- Create: `vitest.config.ts`
- Create: `src/test/setup.ts`
- Create: `vercel.json`
- Test: `src/test/foundation.test.ts`

**Interfaces:**
- Produces: Tokens CSS em `@theme` (`--color-surface`, `--color-primary`, `--color-accent`, `--color-whatsapp`, `--color-whatsapp-hover`, `--color-error`, `--color-footer-bg`, `--font-display`, `--font-sans`), utilitários `.container` e `.scrollbar-hide`, configuração de testes `npm test`.

- [ ] **Step 1: Install dependencies and test harness**

Run:
```powershell
npm install @tanstack/react-router lucide-react
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```
Expected: packages added to `package.json` and `package-lock.json` without peer conflict errors.

- [ ] **Step 2: Write the failing foundation test**

Create `src/test/foundation.test.ts`:
```ts
import { describe, expect, it } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(__dirname, '../..');

describe('project foundation', () => {
  it('defines Vercel SPA rewrite to index.html', () => {
    const vercelPath = resolve(root, 'vercel.json');
    expect(existsSync(vercelPath)).toBe(true);
    const config = JSON.parse(readFileSync(vercelPath, 'utf-8'));
    expect(config.rewrites).toContainEqual({
      source: '/(.*)',
      destination: '/index.html',
    });
  });

  it('defines classic antiquário tokens and typography in globals.css', () => {
    const css = readFileSync(resolve(root, 'src/styles/globals.css'), 'utf-8');
    expect(css).toContain('--color-surface: #F4EFE6');
    expect(css).toContain('--color-primary: #2F4538');
    expect(css).toContain('--color-accent: #9A6B2F');
    expect(css).toContain('--color-whatsapp: #1F7A4C');
    expect(css).toContain('--font-display:');
    expect(css).toContain('@utility container');
  });
});
```

- [ ] **Step 3: Configure Vitest and run test to confirm it fails**

Create `vitest.config.ts` (standalone `defineConfig` from `vitest/config` with `environment: 'jsdom'`, `setupFiles: ['./src/test/setup.ts']`) and `src/test/setup.ts` (`import '@testing-library/jest-dom/vitest';`). Add `"test": "vitest run"` to `package.json` scripts.
Run: `npm test`
Expected: FAIL (`vercel.json` missing, tokens missing in `globals.css`).

- [ ] **Step 4: Implement `vercel.json`, `index.html`, and `src/styles/globals.css`**

- `vercel.json`: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
- `index.html`: `<html lang="pt-BR">`, `<title>Acervo Particular — Antiguidades & Colecionáveis</title>`, Google Fonts `<link>` for `Cormorant Garamond` (500, 600, 700) and `Plus Jakarta Sans` (400, 500, 600, 700).
- `src/styles/globals.css`: `@import "tailwindcss";`, `@theme` block with all tokens from spec Section 5.1 (`--color-background: #FFFFFF`, `--color-surface: #F4EFE6`, `--color-surface-alt: #EAE2D3`, `--color-border: #D4C9B8`, `--color-text: #1F1B18`, `--color-text-secondary: #4A423B`, `--color-text-tertiary: #7A6F64`, `--color-heading: #2B2118`, `--color-primary: #2F4538`, `--color-primary-hover: #23352B`, `--color-accent: #9A6B2F`, `--color-accent-hover: #7D5422`, `--color-accent-light: #F3E8D6`, `--color-whatsapp: #1F7A4C`, `--color-whatsapp-hover: #17603B`, `--color-error: #B83B3B`, `--color-footer-bg: #211D1A`, `--font-display`, `--font-sans`), `body` base styles (`background-color: var(--color-surface); color: var(--color-text); font-family: var(--font-sans);`), `@utility container` (`max-width: 1440px; margin: 0 auto; padding: 0 10px;`), and `.scrollbar-hide`.

- [ ] **Step 5: Run tests to verify pass and commit**

Run: `npm test`
Expected: PASS (2 tests passing).
```powershell
git add package.json package-lock.json vitest.config.ts src/test/setup.ts src/test/foundation.test.ts vercel.json index.html src/styles/globals.css
git commit -m "chore: configure design tokens, test harness and Vercel SPA rewrite"
```

---

### Task 2: Store Config JSON, Catalog Types, Comment-Safe JSON Loader & Image Resolver

**Files:**
- Create: `src/types/catalog.ts`
- Create: `src/data/jsonc.ts`
- Create: `src/config/store.json`
- Create: `src/data/store.ts`
- Create: `src/data/categories.ts`
- Create: `src/data/catalog.ts`
- Create: `src/products/catalog.json`
- Test: `src/data/catalog.test.ts`

**Interfaces:**
- Produces (`src/types/catalog.ts`):
  - `CategorySlug = string` (com os 4 slugs padrão em `store.json`: `'colecoes-completas' | 'colecoes-incompletas' | 'brinquedos-avulsos' | 'pecas-avulsas'`)
  - `CompletenessLevel = 'completo' | 'quase-completo' | 'poucas-pecas'`
  - `CatalogItemInput` (`id`, `title`, `description`, `images?: string[]`, `image?: string`, `category`, `condition?`, `completeness?`, `era?`, `collectionName?`)
  - `CatalogPiece` (normalized `CatalogItemInput` with resolved `imageUrls: string[]` and `missingImages: string[]`)
  - `CategoryInfo` (`slug`, `label`, `shortLabel`, `description`)
  - `StoreConfig` (`storeName`, `tagline`, `whatsappNumber`, `hero`, `about`, `footer`, `categories`)
- Produces (`src/data/jsonc.ts`):
  - `stripJsonComments(raw: string): string`
  - `parseJsonWithComments<T>(raw: string): T`
- Produces (`src/data/store.ts`):
  - `getStoreConfig(): StoreConfig` (lê `src/config/store.json?raw` via `parseJsonWithComments`)
- Produces (`src/data/categories.ts`):
  - `CATEGORIES: readonly CategoryInfo[]` (derivado de `getStoreConfig().categories`)
  - `CATEGORY_MAP: Record<string, CategoryInfo>`
  - `COMPLETENESS_LABELS: Record<CompletenessLevel, string>`
  - `isCategorySlug(value: string): boolean`
- Produces (`src/data/catalog.ts`):
  - `resolveProductImages(filenames: string[], imageMap: Record<string, string>): { imageUrls: string[]; missingImages: string[] }`
  - `loadCatalogFromRaw(raw: string, imageMap: Record<string, string>, validCategories?: Set<string>): CatalogPiece[]`
  - `getCatalogPieces(): CatalogPiece[]`
  - `getPieceById(id: string): CatalogPiece | undefined`
  - `getPiecesByCategory(category: string): CatalogPiece[]`

- [ ] **Step 1: Write the failing catalog, store config, and JSONC tests**

Create `src/data/catalog.test.ts` covering:
- `stripJsonComments` removes `//` and `/* ... */` comments and trailing commas without altering `//` or `/* */` inside quoted strings (e.g. `"description": "Link ref // lote /*A*/"`).
- `loadCatalogFromRaw` ignores commented-out items and keeps active ones.
- `loadCatalogFromRaw` normalizes single `image` string into `imageUrls`, matches filenames case-insensitively (`APACHE.JPEG` -> `apache.jpeg`), and records missing filenames in `missingImages` without throwing.
- `loadCatalogFromRaw` skips entries missing `id`, `title`, or valid category from `store.json` instead of crashing the catalog.
- `getStoreConfig()` loads `src/config/store.json` with `storeName`, `whatsappNumber`, `hero`, `about`, `footer`, and 4 `categories`.
- `getCatalogPieces()` loads the real `src/products/catalog.json` and resolves all 7 images present in `src/products/images/` with `missingImages` empty.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/data/catalog.test.ts`
Expected: FAIL (modules not found).

- [ ] **Step 3: Implement types, `jsonc.ts`, `store.json`, `store.ts`, `categories.ts`, `catalog.ts`, and `src/products/catalog.json`**

- In `src/data/jsonc.ts`: implement a single-pass character scanner for `stripJsonComments(raw: string): string` that tracks `inString` and escaped quotes `\"`, strips `//...\n` and `/*...*/` outside strings, and removes trailing commas before `}` or `]`.
- In `src/config/store.json`: configure `storeName` (`"Acervo Particular"`), `tagline`, `whatsappNumber` (`"5511999999999"` com comentário indicando substituição pelo número real do cliente), `hero`, `about`, `footer`, e as 4 `categories` (`colecoes-completas`, `colecoes-incompletas`, `brinquedos-avulsos`, `pecas-avulsas`).
- In `src/data/store.ts` e `src/data/categories.ts`: carregar `store.json?raw` via `parseJsonWithComments` e expor `getStoreConfig()`, `CATEGORIES`, `CATEGORY_MAP`, `COMPLETENESS_LABELS`, `isCategorySlug`.
- In `src/data/catalog.ts`: use `import.meta.glob('../products/images/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' })` to build a lowercase-filename lookup map, and import `rawCatalog` from `../products/catalog.json?raw`. Warn in `console.warn` during dev when an image filename is missing or an item is invalid, while returning clean `CatalogPiece[]`.
- In `src/products/catalog.json`: add a brief header comment explaining how to add/comment/remove items, and populate 7 draft entries referencing `apache.jpeg`, `colecao-apache.jpeg`, `colecao-disney-g.jpeg`, `colecao-disney-m.jpeg`, `colecao-olimpiadas-pepsi.jpeg`, `donald.jpeg`, and `olimpiadas-id.jpeg` across the 4 categories with realistic placeholder titles, commercial details (`condition`, `completeness`, `era`, `collectionName`), and zero prices.

- [ ] **Step 4: Run tests to verify pass and commit**

Run: `npx vitest run src/data/catalog.test.ts`
Expected: PASS (all store, catalog, and JSONC tests passing).
```powershell
git add src/types/catalog.ts src/data/jsonc.ts src/config/store.json src/data/store.ts src/data/categories.ts src/data/catalog.ts src/products/catalog.json src/data/catalog.test.ts
git commit -m "feat: add store.json config, catalog JSONC loader and image resolver"
```

---

### Task 3: Bag State (`CartContext`) & WhatsApp Message Helper

**Files:**
- Create: `src/helpers/whatsapp.ts`
- Create: `src/contexts/CartContext.tsx`
- Test: `src/helpers/whatsapp.test.ts`
- Test: `src/contexts/CartContext.test.tsx`

**Interfaces:**
- Consumes: `CatalogPiece` from `src/types/catalog.ts`, `getCatalogPieces` from `src/data/catalog.ts`.
- Produces (`src/helpers/whatsapp.ts`):
  - `normalizeWhatsappNumber(raw?: string): string`
  - `isWhatsappConfigured(raw?: string): boolean`
  - `buildSinglePieceMessage(piece: Pick<CatalogPiece, 'title'>, pieceUrl?: string): string`
  - `buildBagMessage(pieces: Array<Pick<CatalogPiece, 'title'>>): string`
  - `buildWhatsappUrl(message: string, rawPhone?: string): string | null`
- Produces (`src/contexts/CartContext.tsx`):
  - `BAG_STORAGE_KEY = '@Acervo:bag'`
  - `CartProvider` (`children`, optional `availablePieces?: CatalogPiece[]` defaulting to `getCatalogPieces()`)
  - `useCart(): { items: CatalogPiece[]; itemCount: number; isOpen: boolean; openBag: () => void; closeBag: () => void; hasItem: (id: string) => boolean; addItem: (id: string) => void; removeItem: (id: string) => void; toggleItem: (id: string) => void; clearBag: () => void }`

- [ ] **Step 1: Write the failing WhatsApp and CartContext tests**

- `src/helpers/whatsapp.test.ts`:
  - `normalizeWhatsappNumber('+55 (11) 99999-8888') === '5511999998888'` and empty/short strings return `''`.
  - `buildBagMessage` formats 1 piece (`Oi, me interessei no produto X. Podemos negociá-lo?`) and multiple pieces (`Oi, me interessei nos produtos X, Y, Z. Podemos negociá-los?`) without any price or currency symbol.
  - `buildSinglePieceMessage` formats piece title + optional URL (`Oi, me interessei no produto X (https://...). Podemos negociá-lo?`).
  - `buildWhatsappUrl` returns `null` when phone is empty/invalid instead of `wa.me/undefined`, and returns properly `encodeURIComponent`-encoded `https://wa.me/...` when valid.
- `src/contexts/CartContext.test.tsx`:
  - Adding the same piece ID twice keeps `itemCount === 1` (unique-piece semantics).
  - Initializing `localStorage` (`@Acervo:bag`) with `['valid-id', 'sold-removed-id']` prunes `'sold-removed-id'` so only active catalog items remain in `items`.
  - `toggleItem` adds/removes cleanly and persists to `@Acervo:bag`; `clearBag` empties state and storage.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/helpers/whatsapp.test.ts src/contexts/CartContext.test.tsx`
Expected: FAIL (modules not found).

- [ ] **Step 3: Implement `src/helpers/whatsapp.ts` and `src/contexts/CartContext.tsx`**

- In `src/helpers/whatsapp.ts`: default phone reads `getStoreConfig().whatsappNumber`; strip all non-digits in `normalizeWhatsappNumber` and treat `< 10` digits as unconfigured; return `null` from `buildWhatsappUrl` if unconfigured.
- In `src/contexts/CartContext.tsx`: read `@Acervo:bag` safely inside `try/catch`, filter stored IDs against `availablePieces`, deduplicate via `Set`, and sync changes to `localStorage`.

- [ ] **Step 4: Run tests to verify pass and commit**

Run: `npx vitest run src/helpers/whatsapp.test.ts src/contexts/CartContext.test.tsx`
Expected: PASS.
```powershell
git add src/helpers/whatsapp.ts src/contexts/CartContext.tsx src/helpers/whatsapp.test.ts src/contexts/CartContext.test.tsx
git commit -m "feat: add unique-piece bag context and WhatsApp message builder"
```

---

### Task 4: Layout Shell (`ImagePlaceholder`, `Header`, `MenuMobile`, `CartDrawer`, `Footer`)

**Files:**
- Create: `src/components/ImagePlaceholder.tsx`
- Create: `src/components/Header.tsx`
- Create: `src/components/MenuMobile.tsx`
- Create: `src/components/CartDrawer.tsx`
- Create: `src/components/Footer.tsx`
- Test: `src/components/CartDrawer.test.tsx`

**Interfaces:**
- Consumes: `CATEGORIES` (`src/data/categories.ts`), `useCart` (`src/contexts/CartContext.tsx`), `buildBagMessage`, `buildWhatsappUrl` (`src/helpers/whatsapp.ts`), TanStack Router `Link`.
- Produces:
  - `ImagePlaceholder({ label, hint?, className?, tone? })` — renders warm framed editorial placeholder (`--color-surface-alt`, `--color-border`, camera/image icon from `lucide-react`, clear Portuguese label indicating future photo).
  - `Header({ onOpenMobileMenu: () => void })` — floating capsule (`fixed top-0 left-0 right-0 z-20`, inner `bg-background/95 backdrop-blur rounded-2xl shadow-md max-w-330 mx-auto`), brand name `"Acervo Particular"`, links (`Acervo`, 4 categories, `Sobre`), `CartButton` with `--color-error` count badge.
  - `MenuMobile({ isOpen: boolean; onClose: () => void })` — left slide-out drawer with navigation links + direct WhatsApp link.
  - `CartDrawer()` — right slide-out drawer (`w-80 md:w-100 bg-background`), displays selected pieces (thumbnail or `ImagePlaceholder`, title, category label, optional `collectionName`/`completeness`, remove button), empty state, clear bag button, and footer with item count, negotiation disclaimer, and `Enviar Lista no WhatsApp` CTA (`bg-whatsapp hover:bg-whatsapp-hover text-white`). If `whatsappNumber` in `src/config/store.json` is not configured/valid, shows an accessible inline alert explaining configuration instead of a broken link.
  - `Footer()` — dark warm `bg-footer-bg text-surface-alt`, copy read from `getStoreConfig()`, category links, `Sobre o Acervo`, direct WhatsApp link, personal copyright line (no newsletter, no CNPJ).

- [ ] **Step 1: Write the failing `CartDrawer` test**

Create `src/components/CartDrawer.test.tsx` (wrapping with `CartProvider` and mocking TanStack `Link` or providing a minimal router wrapper):
- When closed (`isOpen === false`), drawer is hidden/off-screen (`aria-hidden="true"`).
- When open with 2 pieces, renders both titles, shows `2 peças selecionadas`, renders NO currency/price text (`R$`), builds the `https://wa.me/` link with both titles when phone is provided, and calls `removeItem` when clicking the remove button on a piece.
- When phone is unconfigured, renders an informative configuration message instead of opening an invalid WhatsApp URL.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/CartDrawer.test.tsx`
Expected: FAIL (`CartDrawer` not found).

- [ ] **Step 3: Implement `ImagePlaceholder`, `Header`, `MenuMobile`, `CartDrawer`, and `Footer`**

Implement each component following the exact visual proportions, radii (`rounded-2xl`, `rounded-md`, `rounded-full`), and backdrop transitions (`bg-black/70`) from `DESIGN.md` Section 1.3 and Section 2.1.

- [ ] **Step 4: Run tests to verify pass and commit**

Run: `npx vitest run src/components/CartDrawer.test.tsx`
Expected: PASS.
```powershell
git add src/components/ImagePlaceholder.tsx src/components/Header.tsx src/components/MenuMobile.tsx src/components/CartDrawer.tsx src/components/Footer.tsx src/components/CartDrawer.test.tsx
git commit -m "feat: add layout shell components and Sacola de Interesse drawer"
```

---

### Task 5: Home Editorial Sections (`Hero`, `Categories`, `Gallery`, `HomePage`)

**Files:**
- Create: `src/components/Hero.tsx`
- Create: `src/components/Categories.tsx`
- Create: `src/components/Gallery.tsx`
- Create: `src/pages/HomePage.tsx`
- Test: `src/pages/HomePage.test.tsx`

**Interfaces:**
- Consumes: `ImagePlaceholder` (`src/components/ImagePlaceholder.tsx`), `CATEGORIES` (`src/data/categories.ts`), `getCatalogPieces` (`src/data/catalog.ts`), TanStack Router `Link`.
- Produces:
  - `Hero()` — `h-125 rounded-[20px]` editorial banner using `ImagePlaceholder` (with dark overlay scrim for contrast), copy from `getStoreConfig().hero` in display heading (`--font-display`), and two pill CTAs (`Explorar Acervo` -> `/products`, `Sobre o Acervo` -> `/about`).
  - `Categories({ pieces: CatalogPiece[] })` — mobile horizontal snap carousel (`scrollbar-hide`) -> desktop `lg:grid-cols-4` rendering the 4 categories with `ImagePlaceholder` cards, piece counts, and category links (`/products/category/$category`).
  - `Gallery({ pieces: CatalogPiece[] })` — 4x3 Bento Grid (`highlight` 2x2 + 5 complementary areas) per `DESIGN.md` Section 1.3 item 5; uses existing product images for featured slots if available and `ImagePlaceholder` mockups for editorial slots without dedicated photos, with interactive overlay (`Ver Acervo` / `Explorar Coleções`).
  - `HomePage()` — composes `Hero`, `Categories`, and `Gallery` inside `.container` with header top-offset compensation (`pt-28 md:pt-32`).

- [ ] **Step 1: Write the failing `HomePage` test**

Create `src/pages/HomePage.test.tsx`:
- Renders Hero headline and links to `/products` and `/about`.
- Renders all 4 categories (`Coleções Completas`, `Coleções Incompletas`, `Brinquedos Avulsos`, `Peças Avulsas`) with links to `/products/category/<slug>`.
- Renders Gallery section with clear placeholder indicators for missing editorial photos and zero price text (`R$`).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/pages/HomePage.test.tsx`
Expected: FAIL (`HomePage` not found).

- [ ] **Step 3: Implement `Hero`, `Categories`, `Gallery`, and `HomePage`**

Match `DESIGN.md` layout structure (500px Hero/Category cards, `rounded-[20px]`, Bento Grid responsive rules in `globals.css` or component CSS classes) while ensuring every editorial slot without a real image displays a tasteful `ImagePlaceholder` mockup.

- [ ] **Step 4: Run tests to verify pass and commit**

Run: `npx vitest run src/pages/HomePage.test.tsx`
Expected: PASS.
```powershell
git add src/components/Hero.tsx src/components/Categories.tsx src/components/Gallery.tsx src/pages/HomePage.tsx src/pages/HomePage.test.tsx
git commit -m "feat: build Home page with Hero, Categories and Bento Gallery mockups"
```

---

### Task 6: Catalog, Piece Detail, About Pages & TanStack Router Wiring

**Files:**
- Create: `src/components/ProductCard.tsx`
- Create: `src/pages/CatalogPage.tsx`
- Create: `src/pages/ProductDetailPage.tsx`
- Create: `src/pages/AboutPage.tsx`
- Create: `src/router.tsx`
- Modify: `src/App.tsx`
- Modify: `src/main.tsx`
- Test: `src/pages/CatalogAndDetail.test.tsx`

**Interfaces:**
- Consumes: `CatalogPiece`, `CategorySlug` (`src/types/catalog.ts`), `CATEGORIES`, `CATEGORY_MAP`, `COMPLETENESS_LABELS`, `isCategorySlug` (`src/data/categories.ts`), `getCatalogPieces`, `getPieceById`, `getPiecesByCategory` (`src/data/catalog.ts`), `useCart` (`src/contexts/CartContext.tsx`), `buildSinglePieceMessage`, `buildWhatsappUrl` (`src/helpers/whatsapp.ts`), `ImagePlaceholder`, `Header`, `MenuMobile`, `CartDrawer`, `Footer`.
- Produces:
  - `ProductCard({ piece: CatalogPiece })` — white card (`bg-background rounded-2xl shadow-md`), primary image (or `ImagePlaceholder`), category & completeness badges, `title`, commercial summary (`collectionName`, `era`, `condition` when present), NO price, link to `/products/$productId` (`Ver detalhes`), and Sacola toggle button (`Adicionar à sacola` / `Na sacola`).
  - `CatalogPage({ categorySlug?: string })` — handles `/products` and `/products/category/$category`; invalid category slug displays a clear fallback message in Portuguese with link to `/products`. Includes category filter pills and piece count.
  - `ProductDetailPage({ productId: string })` — breadcrumb, `flex-col lg:flex-row` layout, image gallery with thumbnail switcher, commercial specs block (`Coleção`, `Grau de completude`, `Estado de conservação`, `Época aproximada` rendered only when defined), full `description`, static negotiation notice (no CEP/price), `Tenho interesse — Chamar no WhatsApp` CTA, and `Adicionar à Sacola de Interesse` / `Na sacola — Abrir sacola` toggle. Invalid `productId` renders a Portuguese not-found view with link back to `/products`.
  - `AboutPage()` — 50/50 split-screen (`md:min-h-[calc(100vh-8rem)]`) with `ImagePlaceholder` + copy from `getStoreConfig().about`.
  - `src/router.tsx` — exports `createAppRouter(history?)` using TanStack Router code-based routes (`/`, `/products`, `/products/category/$category`, `/products/$productId`, `/about`) + `notFoundComponent`.

- [ ] **Step 1: Write the failing `CatalogAndDetail` test**

Create `src/pages/CatalogAndDetail.test.tsx` using `createMemoryHistory` with `createAppRouter`:
- Navigating to `/products` renders all 7 catalog items, category filter tabs, and zero price values (`R$`).
- Navigating to `/products/category/colecoes-completas` filters to items in that category; navigating to `/products/category/invalida` renders the Portuguese fallback state with link to `/products`.
- Navigating to `/products/<id>` displays the piece's title, commercial fields (`condition`, `completeness`, `era`, `collectionName` when set), WhatsApp link containing the piece title, and adds/toggles the piece in the bag (`CartDrawer` badge updates).
- Navigating to `/products/nao-existe` renders a clean Portuguese not-found message with link to `/products`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/pages/CatalogAndDetail.test.tsx`
Expected: FAIL (modules not found).

- [ ] **Step 3: Implement `ProductCard`, `CatalogPage`, `ProductDetailPage`, `AboutPage`, `src/router.tsx`, `src/App.tsx`, and `src/main.tsx`**

Ensure root route in `src/router.tsx` wraps `<CartProvider>` around `<Header>`, `<MenuMobile>`, `<main><Outlet /></main>`, `<CartDrawer>`, and `<Footer>`, and scrolls to top on route change.

- [ ] **Step 4: Run tests to verify pass and commit**

Run: `npx vitest run src/pages/CatalogAndDetail.test.tsx`
Expected: PASS.
```powershell
git add src/components/ProductCard.tsx src/pages/CatalogPage.tsx src/pages/ProductDetailPage.tsx src/pages/AboutPage.tsx src/router.tsx src/App.tsx src/main.tsx src/pages/CatalogAndDetail.test.tsx
git commit -m "feat: add catalog, piece detail, about pages and TanStack Router setup"
```

---

### Task 7: Full Verification (Tests, Typecheck, Lint & Production Build)

**Files:**
- Verify: entire workspace (`npm test`, `npm run lint`, `npm run build`)

- [ ] **Step 1: Run full test suite**

Run: `npm test`
Expected: PASS — all test files (`foundation.test.ts`, `catalog.test.ts`, `whatsapp.test.ts`, `CartContext.test.tsx`, `CartDrawer.test.tsx`, `HomePage.test.tsx`, `CatalogAndDetail.test.tsx`) pass with 0 failures and 0 skipped tests.

- [ ] **Step 2: Run TypeScript check, ESLint, and Vite production build**

Run:
```powershell
npx tsc -b; if ($LASTEXITCODE -eq 0) { npm run lint }; if ($LASTEXITCODE -eq 0) { npm run build }
```
Expected: `tsc -b`, `eslint .`, and `vite build` all exit with code 0 and produce `dist/` with bundled assets from `src/products/images/`.

- [ ] **Step 3: Smoke check `dist/` output and commit any final fixes**

Verify `dist/index.html` and `dist/assets/` contain the expected bundled images and CSS/JS files, and ensure `git status` is clean.
