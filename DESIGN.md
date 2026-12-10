# DESIGN.md — Sistema de Design (Base SyntaxWear) & Guia de Adaptação para Antiquário Sem Backend

Este documento registra as decisões visuais, tokens de estilo, arquitetura de layout e padrões de componentes do projeto **SyntaxWear**, servindo como especificação prática para construir o próximo projeto: um **e-commerce estático (sem backend) de antiguidades de acervo particular**, sem CNPJ/empresa formal e com fechamento de pedido via **WhatsApp** com mensagem personalizada.

> **Como usar este arquivo:**
> - **Seção 1 (Sistema de Design SyntaxWear):** descreve fielmente o que está implementado no SyntaxWear (tokens, tipografia, grid, componentes e comportamento responsivo) e aponta pontos de melhoria para padronização.
> - **Seção 2 (Adaptação para o Antiquário via WhatsApp):** traduz o mesmo esqueleto visual e experiência de uso para uma estética clássica/antiquária, removendo fluxos dependentes de backend/empresa e especificando o fluxo de Sacola de Interesse + WhatsApp.

---

## 1. Sistema de Design do SyntaxWear (Referência Original)

### 1.1 Conceito Visual e Linguagem Estética
O SyntaxWear adota uma estética **editorial limpa com alto contraste**:
- **Superfície neutra clara (`--color-surface`)** como tela de fundo geral, permitindo que imagens grandes com cantos bastante arredondados (`rounded-[20px]`) e cards brancos elevados (`bg-white rounded-2xl shadow-md`) respirem sem poluição visual.
- **Cabeçalho flutuante em cápsula retangular** (`fixed`, centralizado, fundo branco, cantos `rounded-2xl`) sobreposto ao topo da página, transmitindo leveza moderna.
- **Fotografia imersiva na Home**: banners e mosaicos em proporções generosas (`500px` de altura no Hero/Categorias e Bento Grid `4x3` na Galeria) com overlays escuros sutis (`bg-black/20` a `bg-black/30`) para garantir leitura do texto branco.
- **Cartões de produto minimalistas**: fundo branco puro, imagem limpa ocupando a largura superior, poucas linhas de texto e ação direta.

---

### 1.2 Tokens de Design (`src/styles/globals.css`)

O projeto utiliza **Tailwind CSS v4** (`@import "tailwindcss";`) com tokens definidos em `@theme`:

#### Paleta de Cores (SyntaxWear)
| Token CSS | Valor HSL | Aproximação Hex | Papel Semântico |
| :--- | :--- | :--- | :--- |
| `--color-background` | `hsl(0, 0%, 100%)` | `#FFFFFF` | Fundo de cards, header, modais e drawers |
| `--color-surface` | `hsl(0, 0%, 96%)` | `#F5F5F5` | Fundo principal da aplicação (`body`) |
| `--color-surface-alt` | `hsl(0, 0%, 93%)` | `#EDEDED` | Textos suaves sobre fundo escuro (ex.: títulos do Footer) |
| `--color-border` | `hsl(0, 0%, 80%)` | `#CCCCCC` | Bordas padrão de inputs e separadores |
| `--color-border-alt` | `hsl(0, 0%, 73%)` | `#BABABA` | Placeholders em inputs claros (ex.: newsletter) |
| `--color-gray-light` | `hsl(0, 0%, 85%)` | `#D9D9D9` | Divisores leves |
| `--color-gray-text` | `hsl(0, 0%, 40%)` | `#666666` | Textos auxiliares (ex.: `"OU"` no separador) |
| `--color-text` | `hsl(0, 0%, 10%)` | `#1A1A1A` | Texto principal escuro em páginas institucionais |
| `--color-text-secondary` | `hsl(0, 0%, 26%)` | `#424242` | Corpo de texto secundário |
| `--color-text-tertiary` | `hsl(0, 0%, 53%)` | `#878787` | Textos de apoio e hover em links do rodapé |
| `--color-heading` | `hsl(0, 0%, 20%)` | `#333333` | Títulos escuros |
| `--color-primary` | `hsl(267, 60%, 40%)` | `#6629A3` | Roxo institucional da marca (texto do botão primário branco) |
| `--color-primary-hover` | `hsl(267, 60%, 35%)` | `#59248F` | Estado hover do `--color-primary` |
| `--color-accent` | `hsl(253, 82%, 58%)` | `#5B3CEB` | Acento vibrante (links, foco de inputs, CTA de formulário) |
| `--color-accent-hover` | `hsl(253, 68%, 46%)` | `#4326C4` | Estado hover do `--color-accent` |
| `--color-accent-light` | `hsl(253, 100%, 94%)` | `#E8E0FF` | Fundo claro de destaque para acentos |
| `--color-link` | `hsl(210, 85%, 58%)` | `#3994F0` | Links informativos |
| `--color-link-hover` | `hsl(210, 80%, 50%)` | `#1A7FE6` | Hover de links informativos |
| `--color-error` | `hsl(0, 83%, 58%)` | `#EE3B3B` | Validação de erro e badge do carrinho |
| `--color-footer-bg` | `hsl(0, 0%, 20%)` | `#333333` | Fundo do rodapé |
| `--color-footer-hover` | `hsl(0, 0%, 80%)` | `#CCCCCC` | Hover de elementos do rodapé |

> **Observação técnica do SyntaxWear:** `body` define `color: #ffffff; background-color: var(--color-surface);`. Por isso, páginas e blocos sobre fundo claro aplicam explicitamente `text-black` ou `text-text`. No novo projeto, recomenda-se inverter o padrão do `body` para `color: var(--color-text)` e aplicar `text-white` apenas sobre fundos escuros e overlays.

> **Hardcodes observados para evitar no novo projeto:** em alguns pontos do SyntaxWear há cores fora do `@theme` (`bg-black`, `hover:bg-gray-800`, `#212a2f`, `#38373A`, `#878787`). No projeto de antiguidades, centralize todos esses valores em tokens semânticos no `@theme`.

---

#### Tipografia
- **Fonte original:** `Ubuntu` (`sans-serif`), carregada localmente via `@font-face` (`ubuntu-regular-400.woff2` e `ubuntu-medium-500.woff2`) e associada ao token `--font-display`.
- **Escala tipográfica usada nos componentes:**
  - Título de página editorial (`About`): `text-5xl lg:text-6xl font-medium`
  - Título do produto (`ProductDetails`): `text-4xl font-bold`
  - Título de catálogo (`Products`): `text-3xl` + subtítulo descritivo
  - Preço em destaque / Títulos de seção (`OurStores`, `CartDrawer`): `text-2xl` a `text-3xl font-bold`
  - Subtítulo Hero / Overlay: `text-2xl leading-9 tracking-widest`
  - Eyebrow Hero / Overlay: `text-xl font-medium tracking-wider`
  - Título de card (`ProductCard`): `text-lg font-semibold`
  - Corpo padrão e links do footer: `text-base` a `text-xl`
  - Breadcrumbs, preços riscados e metadados: `text-sm` (`14px`) e `text-xs` (`12px`) para labels/badges.

---

#### Container, Espaçamento, Bordas e Elevação
- **Utilitário `.container`:**
  ```css
  @utility container {
      max-width: 1440px;
      margin: 0 auto;
      padding: 0 10px;
  }
  ```
- **Compensação do Header Fixo:** páginas internas sem banner full-bleed aplicam `pt-44 md:pt-54` (`176px` / `216px` no Tailwind v4) para o conteúdo não ficar sob o header flutuante.
- **Raios de borda (hierarquia por escala):**
  - Seções fotográficas grandes (Hero, Categorias, Galeria, Banner): `rounded-[20px]`
  - Header flutuante, cards de produto e imagem principal do produto: `rounded-2xl` (`16px`)
  - Botões de ação de bloco (`CEPForm`, `Adicionar ao carrinho`) e inputs: `rounded-md` (`6px`)
  - Botões pílula sobre fotografia (`Button`) e inputs de newsletter: `rounded-full` / `rounded-[30px]`
- **Elevação e Overlays:**
  - Cards sobre `#F5F5F5`: `shadow-md` sem borda visível.
  - Overlay em banners estáticos: `bg-black/30`.
  - Overlay interativo em galeria: `bg-black/20` sempre visível no mobile (`opacity-100`) e revelado no hover/focus no desktop (`md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100`).
  - Backdrop de drawers (`CartDrawer` e `MenuMobile`): `fixed inset-0 bg-black/70` com transição `duration-500` / `duration-600 ease-in-out`.

---

### 1.3 Estrutura de Layout e Padrões de Componentes

1. **`Header` Flutuante (`src/components/Header`):**
   - `fixed top-5 left-0 right-0 z-10 mx-10` com caixa interna `bg-white text-black max-w-330 mx-auto flex justify-between items-center py-3 px-7 rounded-2xl mt-5`.
   - Esquerda: Logo (`w-32 md:w-36`).
   - Centro (`hidden lg:block`): links principais de categoria com `gap-10`.
   - Direita: links institucionais + ícones utilitários + `CartButton` com badge circular (`bg-error text-white rounded-full h-5 w-5 text-xs`). No mobile (`lg:hidden`), exibe o gatilho do `MenuMobile`.

2. **`MenuMobile` (`src/components/MenuMobile`):**
   - Drawer lateral esquerdo (`w-full`) com cabeçalho escuro (`bg-black text-white p-5`) e lista vertical rolável (`h-[calc(100%-140px)]`).

3. **`Hero` (`src/components/Hero`):**
   - Container com seção `relative h-125 rounded-[20px] mb-10`.
   - Imagem `w-full h-full object-cover rounded-[20px]`.
   - Bloco de texto e CTAs posicionado no quadrante inferior direito (`bottom-0 flex justify-end px-6 md:px-24 pb-32`), largura controlada (`w-97`), título + subtítulo + par de `Button` (`secondary` contorno branco + `primary` branco sólido).

4. **`Categories` (`src/components/Categories`):**
   - Mobile/Tablet: carrossel horizontal com scroll oculto (`.scrollbar-hide`) e snap (`flex gap-2.5 overflow-x-auto snap-x snap-mandatory`, cada card `w-[95%] md:w-1/2 shrink-0 h-125`).
   - Desktop (`lg:`): grade simétrica `lg:grid lg:grid-cols-4 lg:gap-4`.
   - Cada card usa imagem de fundo (`bg-cover bg-center rounded-[20px]`), véu `bg-black/30` e `Button` `secondary` centralizado.

5. **`Gallery` (`src/components/Gallery`):**
   - Bento Grid em CSS Grid com `grid-template-areas`:
     - **Desktop (`4 colunas x 3 linhas de 300px`, `gap-7.5`):**
       - Área `highlight` (2x2) com hover overlay + `Overlay` (título, subtítulo e 2 botões de ação).
       - Área `sneaker-purple` (2x1 topo direito), `model` (1x2 vertical), `sneaker-color` (1x1), `sneaker-white` (2x1 base esquerda), `sneaker-silver` (1x1).
     - **Tablet (`768px–1320px`):** altura das linhas proporcional à viewport (`calc((100vw-110px)/4)`).
     - **Mobile (`max-md`):** `grid-cols-2`, 5 linhas automáticas, `gap-2.5`, proporções explícitas (`aspect-2/1` para faixas horizontais e `aspect-square` para cards quadrados).

6. **`ProductList` e `ProductCard` (`src/components/ProductList`, `src/components/ProductCard`):**
   - Grid responsivo `grid-cols-[repeat(auto-fill,minmax(350px,1fr))] xl:grid-cols-3 gap-4`.
   - Card branco (`bg-white rounded-2xl shadow-md`), imagem `w-full max-h-100 object-cover rounded-md`, bloco inferior `p-4` com título (`text-lg font-semibold`), atributo secundário (`color`), linha inferior com preço (`font-bold`) à esquerda e botão de ícone à direita.

7. **Página de Detalhe do Produto (`src/pages/_app/products/$productId.tsx`):**
   - Breadcrumb simples (`Home / Produtos / Nome`).
   - Layout lado a lado (`flex justify-center gap-10`, devendo quebrar em `flex-col lg:flex-row` para responsividade mobile completa): imagem `w-125 bg-white rounded-2xl` + coluna de detalhes com título (`text-4xl font-bold`), atributo, preço original riscado, destaque à vista/PIX, parcelamento, descrição (`max-w-125`), bloco auxiliar (CEP) e CTA `w-full`.

8. **`CartDrawer` (`src/components/CartDrawer`):**
   - Gaveta lateral direita (`w-75 md:w-100 bg-white`), cabeçalho com contador `Carrinho (N)` e botão fechar, lista rolável com thumbnail (`w-24 h-24 md:w-32 md:h-32`), nome, preço, controle de quantidade `[- qty +]` e rodapé fixo (`h-25 p-4`) com botão de ação total.
   - Persistência local via `localStorage` (`CartProvider`).

9. **Páginas Institucionais & `Footer`:**
   - **About (`/about`):** layout split-screen 50/50 (`md:h-screen`), foto full-bleed de um lado, manifesto editorial com título grande (`text-5xl lg:text-6xl`), parágrafo `leading-relaxed` e link estilizado em `uppercase border-b-2 tracking-[2.5px]`.
   - **Footer (`src/components/Footer`):** fundo escuro (`bg-footer-bg`), bloco esquerdo (newsletter + redes sociais) e bloco direito (colunas de navegação), encerrando com linha `border-t border-white` e texto centralizado.

---

## 2. Guia de Adaptação — E-Commerce de Antiguidades (Sem Backend / WhatsApp)

Esta seção orienta a construção do novo projeto mantendo a **arquitetura visual, proporções, espaçamentos e fluidez de componentes do SyntaxWear**, mas adaptando estética, estrutura e fluxos para um **acervo particular de antiguidades vendido diretamente via WhatsApp (sem backend e sem CNPJ)**.

### 2.1 Adaptação Estética: Paleta Clássica / Antiquário & Tipografia

Mantém-se exatamente a estrutura de tokens semânticos do `@theme`, substituindo o roxo futurista e o cinza frio por tons quentes e nobres que valorizam madeira, bronze, porcelana e pátina, **sem perder o alto contraste limpo dos cards**:

#### Paleta Sugerida (Clássica / Acervo Particular)
| Token CSS | Valor Sugerido (HSL / Hex) | Papel no Novo Projeto |
| :--- | :--- | :--- |
| `--color-background` | `#FFFFFF` (ou `#FCFBF8` marfim suave) | Fundo de cards de peça, header flutuante e gaveta lateral |
| `--color-surface` | `#F4EFE6` (`hsl(38, 33%, 93%)`) | Fundo geral quente (linho/pergaminho claro, substitui `#F5F5F5`) |
| `--color-surface-alt` | `#EAE2D3` (`hsl(39, 32%, 87%)`) | Textos suaves no footer escuro e superfícies secundárias |
| `--color-border` | `#D4C9B8` (`hsl(36, 23%, 78%)`) | Bordas sutis de inputs, separadores e badges de época |
| `--color-text` | `#1F1B18` (`hsl(26, 13%, 11%)`) | Texto principal (marrom carvão profundo, mais orgânico que `#000`) |
| `--color-text-secondary` | `#4A423B` (`hsl(28, 11%, 26%)`) | Descrições históricas, conservação e medidas |
| `--color-text-tertiary` | `#7A6F64` (`hsl(30, 10%, 44%)`) | Metadados, legendas e preços comparativos |
| `--color-heading` | `#2B2118` (`hsl(28, 28%, 13%)`) | Títulos principais |
| `--color-primary` | `#2F4538` (`hsl(145, 19%, 23%)`) | **Verde Musgo Clássico** — cor institucional (CTAs principais, destaque da marca) |
| `--color-primary-hover` | `#23352B` (`hsl(145, 21%, 17%)`) | Hover do `--color-primary` |
| `--color-accent` | `#9A6B2F` (`hsl(34, 53%, 39%)`) | **Bronze / Ocre Envelhecido** — links, foco, selos de "Peça Única" |
| `--color-accent-hover` | `#7D5422` (`hsl(33, 57%, 31%)`) | Hover do `--color-accent` |
| `--color-accent-light` | `#F3E8D6` (`hsl(37, 56%, 90%)`) | Fundo de badges ("Peça Única", "Anos 1950", etc.) |
| `--color-whatsapp` | `#1F7A4C` (ou `#25D366` com texto escuro/alto contraste) | **Novo token** exclusivo para o botão de ação no WhatsApp, se desejar destaque imediato |
| `--color-error` | `#B83B3B` (`hsl(0, 52%, 48%)`) | Alertas, item indisponível / reservado e badge da sacola |
| `--color-footer-bg` | `#211D1A` (`hsl(26, 11%, 12%)`) | Rodapé escuro quente (sépia/carvão) |

> **Regra de ouro da adaptação:** os cards continuam muito claros (`#FFFFFF` ou `#FCFBF8`) sobre um fundo suave (`#F4EFE6`), e as fotos das peças seguem como protagonistas com `rounded-2xl` / `rounded-[20px]`. Não use texturas pesadas de papel rasgado ou ornamentos excessivos; a sofisticação vem do respiro, da fotografia e da tipografia.

#### Tipografia Sugerida (Clássica + Legível)
Substituir `Ubuntu` por um par tipográfico editorial, mantendo os papéis de `--font-display` e adicionando `--font-sans`:
- **`--font-display` (Títulos, Hero, Preços em destaque, Nomes de peças):** `'Cormorant Garamond'` ou `'Playfair Display'` (pesos `500` e `600`, `serif`) — traz presença de catálogo de leilão/antiquário sem sacrificar leitura.
- **`--font-sans` (Corpo, navegação, botões, especificações, WhatsApp):** `'Plus Jakarta Sans'` ou `'Inter'` (pesos `400`, `500`, `600`, `sans-serif`) — mantém a clareza funcional da interface do SyntaxWear.

---

### 2.2 Escopo de Páginas e Remoções (Sem Backend e Sem CNPJ)

Como o proprietário está se desfazendo de um acervo pessoal (sem empresa, sem cadastro de usuários e sem servidor):

| Elemento do SyntaxWear | Decisão no Novo Projeto | Motivo |
| :--- | :--- | :--- |
| `/sign-in`, `/sign-up`, `LoginForm`, `RegisterForm`, validação de CPF | **Remover completamente** | Não há autenticação, backend nem coleta de dados pessoais |
| Ícone de usuário no `Header` e bloco "Olá! Faça seu login" no `MenuMobile` | **Remover** | Substituir por link direto de contato/WhatsApp ou manter apenas navegação + `Sobre o Acervo` + `Sacola` |
| `SubscriptionForm` (Newsletter no Footer) | **Remover** | Sem backend para armazenar e-mails |
| `/our-stores` (Nossas Lojas) e referências a CNPJ / lojas físicas / Copyright empresarial | **Remover ou adaptar** | Sem empresa/CNPJ; usar assinatura pessoal no Copyright (ex.: `Acervo Particular — Todas as peças sujeitas à disponibilidade`) |
| `/about` (Sobre Nós) | **Manter e adaptar** | Layout split-screen 50/50 contando a história do acervo familiar/pessoal, o motivo do desapego e que todas as peças são únicas |
| `/` (Home: Hero + Categories + Gallery) | **Manter layout** | Hero com chamada do acervo; `Categories` com categorias de antiguidades; `Gallery` (Bento Grid 4x3) destacando 1 peça principal + 5 fotos de detalhes/ambientes |
| `/products` e `/products/category/$category` | **Manter layout** | Catálogo carregado de arquivo estático local (`src/data/pieces.ts`) |
| `/products/$productId` | **Manter e adaptar** | Trocar "Cor" e "PIX/6x" (ou tornar opcional) por metadados de antiguidade e botões de WhatsApp + Sacola |
| `CEPForm` (ViaCEP com frete fixo por região) | **Substituir por bloco estático informativo** | Antiguidades variam muito em peso e fragilidade; exibir bloco claro: **"Retirada em [Cidade/Bairro] ou envio a combinar pelo WhatsApp"** |

#### Sugestão de Categorias para Antiguidades
Alinhar os links do `Header`, os cards de `Categories` e os menus do `Footer` para 4 a 5 categorias claras (exemplos):
- **Móveis** (`/products/category/moveis`)
- **Porcelanas & Cristais** (`/products/category/porcelanas`)
- **Relógios & Bronze** (`/products/category/relogios`)
- **Decoração & Arte** (`/products/category/decoracao`)

*(A rota `/products` exibe o acervo completo, substituindo o conceito de "Outlet".)*

---

### 2.3 Fluxo de Compra via WhatsApp + "Sacola de Interesse" (`CartDrawer`)

O sistema de carrinho do SyntaxWear (`CartContext` + `CartDrawer` com `localStorage`) deve ser preservado como uma **"Sacola de Interesse"**, oferecendo **dois caminhos complementares** para o visitante:

#### Caminho A — Interesse Direto na Peça (`/products/$productId`)
1. **CTA Principal (largura total `w-full`):** **"Tenho interesse — Chamar no WhatsApp"**
   - Abre `https://wa.me/<NUMERO>?text=<MENSAGEM>` em nova aba (`target="_blank" rel="noopener noreferrer"`).
   - Mensagem pré-preenchida com nome da peça, código/ID, preço anunciado e URL atual da peça.
2. **CTA Secundário (`w-full` contorno):** **"Adicionar à Sacola de Interesse"**
   - Adiciona a peça ao `CartDrawer` para quem deseja negociar mais de um item ou montar um lote.
   - Caso a peça já esteja na sacola, o botão deve indicar **"Na sacola (abrir sacola)"**.

#### Caminho B — Lista Consolidada na Sacola (`CartDrawer`)
- **Adaptação importante para Peça Única:**
  - Diferente de tênis em estoque, antiguidades normalmente são **peças únicas (`quantity = 1`)**.
  - Recomenda-se incluir no tipo `AntiquePiece` um campo opcional `isUnique?: boolean` (padrão `true`): quando `true`, o `ProductCard` e o `CartDrawer` não incrementam para `2, 3...`, apenas alternam entre *"Adicionar à sacola"* e *"Na sacola"* (com botão de remover `X`). Se houver conjuntos/pares com múltiplas unidades (`stock > 1`), mantém-se o seletor `[- qty +]` limitado a `stock`.
- **Rodapé do `CartDrawer`:**
  - Exibe o **Subtotal estimado** das peças selecionadas + aviso sutil (*"Disponibilidade e entrega confirmadas diretamente pelo WhatsApp"*).
  - Botão principal substitui *"Fechar Pedido"* por **"Enviar Lista no WhatsApp"**, gerando uma única mensagem organizada com todos os itens da sacola.

#### Especificação do Helper `whatsapp.ts`
Centralize o número do proprietário e a geração de URL em um helper dedicado (ex.: `src/helpers/whatsapp.ts`):

- **Configuração:** `VITE_WHATSAPP_NUMBER` (formato internacional sem `+` ou espaços, ex.: `5511999999999`).
- **Template para peça única (página de detalhes):**
  ```text
  Olá! Tenho interesse nesta peça do acervo:

  • Peça: Cristaleira Colonial Jacarandá (Ref. #04)
  • Valor anunciado: R$ 2.800,00
  • Link: https://...

  Ela ainda está disponível? Gostaria de combinar os detalhes.
  ```
- **Template para múltiplas peças (`CartDrawer`):**
  ```text
  Olá! Selecionei estas peças do acervo e gostaria de saber se ainda estão disponíveis:

  1. Cristaleira Colonial Jacarandá (Ref. #04) — R$ 2.800,00
  2. Relógio de Parede Carrilhão (Ref. #07) — R$ 950,00

  Total estimado: R$ 3.750,00

  Podemos combinar retirada ou envio?
  ```
- Sempre aplicar `encodeURIComponent(message)` na montagem de `https://wa.me/${phone}?text=${encodeURIComponent(message)}`.

---

### 2.4 Modelo de Dados Estático (`AntiquePiece`)

Evolução da interface `Product` do SyntaxWear (`src/interfaces/product.ts`) para atender antiguidades mantendo compatibilidade visual nos cards:

```ts
export interface AntiquePiece {
  id: number;
  name: string;
  images: string[];          // 1ª imagem usada no ProductCard; demais na galeria da página de detalhe
  price: number;             // Valor em BRL (formatado com Intl.NumberFormat 'pt-BR')
  era: string;               // Ex.: "Década de 1950" (substitui 'color' no subtítulo do card)
  condition: string;         // Ex.: "Ótimo estado, pátina original"
  material?: string;         // Ex.: "Madeira maciça (Jacarandá)"
  dimensions?: string;       // Ex.: "180cm A x 95cm L x 42cm P"
  description: string;       // História e detalhes da peça
  category: Category;        // Categoria para filtro
  status: 'available' | 'reserved' | 'sold'; // Permite marcar peças já vendidas sem apagar do catálogo
  isUnique?: boolean;        // Padrão true (impede quantidade > 1 na sacola)
}
```

- **Tratamento visual de `status`:**
  - `available`: comportamento padrão com botão de sacola e WhatsApp ativos.
  - `reserved` / `sold`: exibe badge discreta sobre a imagem (`Reservado` ou `Vendido`), mantém a foto no portfólio do acervo se desejado, e desabilita a adição à sacola / altera o CTA para *"Peça já negociada"*.

---

### 2.5 Checklist de Implementação do Novo Projeto

1. **Setup e Tokens:** inicializar projeto Vite + React + TypeScript + Tailwind CSS v4 + TanStack Router (mesma base do SyntaxWear), configurando `src/styles/globals.css` com a paleta clássica da Seção 2.1, as fontes display/sans escolhidas e o utilitário `.container` (`max-width: 1440px`).
2. **Dados Locais e Helpers:** criar `src/data/categories.ts`, `src/data/pieces.ts`, `src/helpers/currency-format.ts` e `src/helpers/whatsapp.ts`.
3. **Estado da Sacola:** adaptar `CartProvider` com chave própria no `localStorage` (ex.: `@Acervo:bag`) respeitando `isUnique` e bloqueando itens com `status !== 'available'`.
4. **Layout Base (`Header`, `MenuMobile`, `CartDrawer`, `Footer`):** replicar exatamente a estrutura visual do SyntaxWear (header flutuante `rounded-2xl`, drawer direito `w-75 md:w-100`, footer escuro sem newsletter e sem CNPJ).
5. **Páginas Principais:**
   - `/` (Home): `Hero` + `Categories` (carrossel mobile -> grid 4 colunas) + `Gallery` (Bento Grid 4x3).
   - `/products` e `/products/category/$category`: listagem com `ProductCard` (`rounded-2xl shadow-md`).
   - `/products/$productId`: galeria simples de fotos, ficha técnica da peça (época, material, dimensões, conservação), info de retirada/envio a combinar, CTA WhatsApp e CTA Sacola.
   - `/about`: história do acervo particular em layout split-screen 50/50.
6. **Revisão de Acessibilidade e Responsividade:** garantir `text-text` como padrão no `body`, `flex-col lg:flex-row` na página de detalhes do produto e contraste AA nos botões (`#2F4538` / `#1F7A4C` com texto branco).
