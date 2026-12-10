# Design Document — Vitrine de Acervo Particular (Antiquário Sem Backend)

**Data:** 2026-12-10  
**Projeto:** `antiquario-template`  
**Referência Visual:** [DESIGN.md](../../../DESIGN.md)

---

## 1. Intenção e Porquê

O proprietário está se desfazendo de um acervo particular composto por coleções completas, coleções incompletas, brinquedos avulsos e peças avulsas de coleções. O público-alvo principal são **responsáveis por antiquários e compradores comerciais** interessados em avaliar lotes e peças para negociação.

O site existe para eliminar o atrito inicial no WhatsApp: em vez de o comprador perguntar o que há disponível ou pedir explicações macro sobre cada item, ele navega pelo acervo, consulta os detalhes comerciais essenciais, marca os itens de interesse em uma sacola e envia uma mensagem consolidada diretamente ao WhatsApp do proprietário. **Não há preços fixos no site**, porque o valor final varia conforme a negociação (peça avulsa, lote ou coleção).

---

## 2. Objetivos, Não-Objetivos e Anti-Objetivos

### Objetivos
- Entregar a vitrine editorial completa baseada no [DESIGN.md](../../../DESIGN.md) (Home com Hero, Categorias e Galeria em mosaico, Catálogo completo e por categoria, Página de Detalhe da peça, Página Sobre o Acervo e Sacola lateral).
- Permitir que o dono adicione, edite ou remova peças editando apenas um arquivo JSON (`src/products/catalog.json`) e colocando as fotos em `src/products/images/`, sem alterar código TypeScript/React.
- Destacar informações comerciais relevantes para antiquários (estado de conservação, grau de completude, época aproximada e coleção de origem).
- Gerar links diretos de WhatsApp (`https://wa.me/...`) tanto na página individual da peça quanto na lista consolidada da Sacola de Interesse.
- Estruturar dados e componentes de forma limpa para facilitar uma evolução futura com painel administrativo.

### Não-Objetivos
- Backend, banco de dados, login/cadastro de usuários, envio de formulários ou newsletter.
- Exibição de preços, descontos, parcelamento, cálculo de frete/CEP ou dados de CNPJ/empresa.
- Dimensões físicas, cidade/UF de retirada ou controle de `status` (disponível/reservado/vendido) no catálogo — quando uma peça for vendida, o proprietário a comenta ou remove do JSON.

### Anti-Objetivos
- Exibir preços ou placeholders de valor monetário em cards, detalhes ou sacola.
- Quebrar o layout ou exibir imagens quebradas onde ainda não há fotografia real (Hero, Categorias, Galeria, Sobre): todas as áreas sem foto devem exibir mockups visuais limpos indicando a necessidade de imagem futura.
- Exigir que o proprietário escreva `import` de imagens em código ao cadastrar um novo produto.

---

## 3. Restrições

- Aplicação 100% estática (Vite + React + TypeScript + Tailwind CSS v4).
- Hospedagem alvo definida na **Vercel**, na raiz do domínio (`/`), com arquivo `vercel.json` configurando rewrite SPA para `/index.html` (garantindo que links diretos de produtos enviados no WhatsApp funcionem ao recarregar).
- Manter as imagens de produtos já existentes em `src/products/images/` funcionando diretamente a partir da pasta atual.
- Manter estética, proporções, raios de borda e paleta clássica/antiquário definidos na Seção 2.1 do [DESIGN.md](../../../DESIGN.md).
- Conteúdo textual, rótulos e mensagens inteiramente em português (pt-BR).

---

## 4. Abordagens Consideradas

### Abordagem 1 — Stack completa do `DESIGN.md` (TanStack Router + `src/products/catalog.json` + `import.meta.glob`) *(Escolhida)*
- **Como funciona:** Utiliza TanStack Router com URLs limpas (`/`, `/products`, `/products/category/$category`, `/products/$productId`, `/about`). Os itens do acervo ficam em `src/products/catalog.json` e as imagens em `src/products/images/` são mapeadas automaticamente via `import.meta.glob` pelo nome do arquivo citado no JSON.
- **Prós:** URLs limpas e compartilháveis para cada peça (úteis ao enviar link específico no WhatsApp), preserva a pasta `src/products/images/` já criada, valida assets no build e segue a arquitetura do `DESIGN.md`.
- **Trade-offs:** Adiciona dependência de roteamento e requer fallback de rota SPA em hospedagem estática (ex.: rewrite para `index.html`).

### Abordagem 2 — Hash routing leve sem router externo
- **Como funciona:** Mesma interface e carregamento de `catalog.json`, navegando por `#/products/...` com estado/hash nativo.
- **Prós:** Menos dependências e zero necessidade de configuração de rewrite em host estático.
- **Trade-offs:** URLs com `#` (menos amigáveis para envio comercial) e diverge do TanStack Router especificado no `DESIGN.md`.

### Abordagem 3 — Catálogo em `public/` via `fetch` em runtime
- **Como funciona:** Move imagens para `public/` e busca `public/catalog.json` via `fetch` no navegador.
- **Prós:** Edição do JSON no servidor sem novo `vite build`.
- **Trade-offs:** Obriga mover as imagens já salvas em `src/products/images/`, perde otimização/empacotamento de assets do Vite e adiciona estados de carregamento assíncrono.

**Decisão:** O proprietário escolheu a **Abordagem 1**.

---

## 5. Especificação do Sistema

### 5.1 Identidade Visual e Tokens (`src/styles/globals.css`)
- **Paleta Clássica (Seção 2.1 do `DESIGN.md`):**
  - `--color-background`: `#FFFFFF` (cards, header flutuante, gavetas)
  - `--color-surface`: `#F4EFE6` (fundo geral quente linho/pergaminho)
  - `--color-surface-alt`: `#EAE2D3` (superfícies secundárias e textos suaves sobre escuro)
  - `--color-border`: `#D4C9B8`
  - `--color-text`: `#1F1B18` (padrão no `body`, corrigindo o texto branco do template original)
  - `--color-text-secondary`: `#4A423B`
  - `--color-text-tertiary`: `#7A6F64`
  - `--color-heading`: `#2B2118`
  - `--color-primary`: `#2F4538` / hover `#23352B` (Verde Musgo Clássico)
  - `--color-accent`: `#9A6B2F` / hover `#7D5422` / light `#F3E8D6` (Bronze / Ocre Envelhecido)
  - `--color-whatsapp`: `#1F7A4C` (hover mais escuro mantendo contraste AA com texto branco)
  - `--color-error`: `#B83B3B` (badge da sacola e alertas)
  - `--color-footer-bg`: `#211D1A`
- **Tipografia:**
  - `--font-display`: `'Cormorant Garamond', Georgia, serif` (ou `'Playfair Display'`) para títulos, Hero, nomes de peças e cabeçalhos de seção.
  - `--font-sans`: `'Plus Jakarta Sans', system-ui, sans-serif` (ou `'Inter'`) para corpo, navegação, badges comerciais, botões e descrições.
  - Carregamento via Google Fonts no `index.html` (ou `@fontsource`) garantindo renderização fiel sem fallback genérico.
- **Utilitários:** `.container` (`max-width: 1440px`, `margin: 0 auto`, `padding: 0 10px`) e `.scrollbar-hide` para o carrossel mobile de categorias.

### 5.2 Configuração da Loja e Categorias (`src/config/store.json`)
Para transformar o projeto em um **template reutilizável sem backend** (onde basta trocar identidade visual, nome da loja, número de contato, categorias, textos institucionais, produtos e imagens), os dados públicos da loja ficam centralizados em `src/config/store.json` (carregado pelo mesmo parser tolerante a comentários usado no catálogo):
- `storeName`, `tagline`
- `whatsappNumber` (número comercial público que compõe o link `https://wa.me/...`, sem necessidade de `.env` em um bundle estático 100% client-side)
- `hero` (`eyebrow`, `title`, `subtitle`)
- `about` (`title`, `paragraphs`)
- `footer` (`description`, `copyright`)
- `categories`: lista configurável no JSON (por padrão as 4 categorias deste acervo: `colecoes-completas` — **Coleções Completas**, `colecoes-incompletas` — **Coleções Incompletas**, `brinquedos-avulsos` — **Brinquedos Avulsos**, `pecas-avulsas` — **Peças Avulsas**).

### 5.3 Modelo de Dados e Carregamento de Catálogo (`src/products/catalog.json`)

O proprietário gerencia os produtos editando apenas `src/products/catalog.json` e mantendo as imagens em `src/products/images/`.

#### Schema de cada item no JSON
```ts
export type CategorySlug =
  | 'colecoes-completas'
  | 'colecoes-incompletas'
  | 'brinquedos-avulsos'
  | 'pecas-avulsas';

export type CompletenessLevel = 'completo' | 'quase-completo' | 'poucas-pecas';

export interface CatalogItemInput {
  id: string;                      // Identificador único curto (ex.: "colecao-apache")
  title: string;                   // Nome/título do produto ou coleção
  description: string;             // Descrição geral / comercial
  images: string[];                // Nomes dos arquivos em src/products/images/ (ex.: ["apache.jpeg"])
                                   // Loader também aceita `image?: string` como atalho se images não for array
  category: CategorySlug;
  condition?: string;              // Estado de conservação (peças individuais ou coleções)
  completeness?: CompletenessLevel;// Grau de completude: "completo" | "quase-completo" | "poucas-pecas"
  era?: string;                    // Época aproximada (ex.: "Anos 1980")
  collectionName?: string;         // Coleção à qual pertence (útil para peças avulsas e coleções incompletas)
}
```

#### Comportamento do Carregador (`src/data/catalog.ts`)
- **Resolução automática de imagens:** usa `import.meta.glob('../products/images/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' })` para mapear nome de arquivo -> URL empacotada pelo Vite. Caso uma imagem listada no JSON não exista na pasta, o item não quebra a página e exibe um fallback visual elegante com aviso discreto.
- **Suporte a comentários no `catalog.json`:** como o proprietário pretende comentar ou apagar itens vendidos diretamente no JSON, o arquivo é importado como texto bruto (`catalog.json?raw`) e passa por um parser que remove comentários `//` e `/* ... */` (fora de strings) antes de `JSON.parse`. Isso permite comentar rapidamente um item vendido sem quebrar o build do Vite.
- **Carga inicial:** preencher entradas iniciais de exemplo em `catalog.json` mapeando as 7 imagens já existentes em `src/products/images/` (`apache.jpeg`, `colecao-apache.jpeg`, `colecao-disney-g.jpeg`, `colecao-disney-m.jpeg`, `colecao-olimpiadas-pepsi.jpeg`, `donald.jpeg`, `olimpiadas-id.jpeg`) para que a vitrine já abra funcional e o dono só precise refinar títulos/descrições/campos comerciais.

### 5.4 Estrutura de Páginas e Componentes

1. **Layout Base (`Header`, `MenuMobile`, `CartDrawer`, `Footer`)**
   - **`Header`:** barra fixa flutuante centralizada (`rounded-2xl`, fundo branco/marfim), logo/nome do acervo à esquerda, links das categorias + `Acervo` + `Sobre` no centro (`lg:flex`) e `CartButton` com badge de quantidade de itens selecionados à direita. Sem ícone de login/usuário.
   - **`MenuMobile`:** drawer lateral esquerdo para telas `< lg` com as rotas principais e atalho para contato no WhatsApp.
   - **`Footer`:** fundo escuro (`--color-footer-bg`), resumo do acervo particular, links para categorias e página Sobre, link direto para WhatsApp e assinatura pessoal no rodapé (sem newsletter, sem CNPJ).

2. **Home (`/`)**
   - **`Hero`:** seção `rounded-[20px]`, fundo com mockup/placeholder editorial elegante indicando *"Imagem de capa do acervo (substituir futuramente)"*, overlay sutil e bloco de título, subtítulo voltado a antiquários/colecionadores e CTAs (`Explorar Acervo` e `Sobre o Acervo`).
   - **`Categories`:** carrossel horizontal com snap no mobile/tablet e grid 4 colunas no desktop (`lg:grid-cols-4`). Cada card representa uma das 4 categorias usando placeholder visual identificado por categoria (ou foto real quando configurada no futuro) + botão para filtrar `/products/category/$category`.
   - **`Gallery` (Bento Grid 4x3):** mantém a estrutura 4x3 (`highlight` 2x2 + 5 blocos complementares) descrita no `DESIGN.md`, usando mockups visuais sinalizados para fotos futuras e permitindo destacar peças do acervo (ex.: linkando o destaque principal para o catálogo ou peça cadastrada).

3. **Catálogo (`/products` e `/products/category/$category`)**
   - Cabeçalho com título dinâmico (Acervo Completo ou nome da categoria), descrição curta de orientação comercial e barra de filtros rápidos entre `Todas` e as 4 categorias.
   - Grid responsivo (`grid-cols-[repeat(auto-fill,minmax(320px,1fr))] xl:grid-cols-3 gap-5`) com **`ProductCard`**:
     - Imagem principal (`rounded-md`, `object-cover`).
     - Badge discreta da categoria e, quando preenchido, selo do grau de completude (`Completo`, `Quase completo`, `Poucas peças`).
     - Título (`text-lg font-semibold`), linha auxiliar com época / coleção de origem (se informadas) e estado de conservação resumido.
     - **Sem preço:** rodapé do card exibe link/texto *"Ver detalhes"* à esquerda e botão direto de toggle para adicionar/remover da Sacola de Interesse à direita.

4. **Detalhe da Peça (`/products/$productId`)**
   - Breadcrumb (`Início / Acervo / [Categoria] / [Título]`).
   - Layout `flex-col lg:flex-row gap-10`:
     - **Esquerda:** foto principal em destaque (`rounded-2xl bg-white`) com seletor de miniaturas caso o item tenha mais de uma imagem em `images`.
     - **Direita:**
       - Categoria + badge de completude (se aplicável).
       - Título (`text-4xl font-bold`).
       - Bloco **Ficha Comercial** em grade/lista limpa exibindo os campos presentes no JSON:
         - **Coleção:** `collectionName` (quando aplicável)
         - **Grau de completude:** rótulo legível para `completeness`
         - **Estado de conservação:** `condition`
         - **Época aproximada:** `era`
       - Descrição completa (`description`).
       - Bloco informativo discreto (substituindo o antigo `CEPForm`): *"Peça disponível para negociação direta — valores e condições de retirada ou envio são combinados pelo WhatsApp."*
       - **CTA Principal (`w-full`, `--color-whatsapp`):** *"Tenho interesse — Chamar no WhatsApp"*.
       - **CTA Secundário (`w-full`, contorno `--color-primary`):** *"Adicionar à Sacola de Interesse"* (ou *"Na sacola — Abrir sacola"* se o item já estiver selecionado).

5. **Sobre o Acervo (`/about`)**
   - Layout split-screen 50/50 do `DESIGN.md`: de um lado mockup visual para foto do acervo; do outro, manifesto curto explicando que se trata de um acervo particular em desapego, com foco em negociação transparente com antiquários e colecionadores.

### 5.5 Sacola de Interesse (`CartContext` + `CartDrawer`) e WhatsApp (`src/helpers/whatsapp.ts`)

- **Comportamento de Peça Única:** cada entrada do catálogo é única (`quantity = 1` implícito). Não há controles `[- qty +]`; na sacola cada item possui thumbnail, título, categoria/subtítulo comercial (ex.: coleção ou completude) e botão remover (`X`), além da opção de limpar a sacola.
- **Persistência:** `localStorage` sob a chave `@Acervo:bag` armazenando os `id`s selecionados (filtrando automaticamente `id`s que não existam mais no `catalog.json` caso o dono tenha removido/comentado um item vendido).
- **Rodapé do `CartDrawer`:**
  - Sem subtotal/preços.
  - Resumo de contagem (`N peça(s) selecionada(s)`) + nota *"Valores e condições de envio/retirada combinados na conversa"*.
  - Botão principal **"Enviar Lista no WhatsApp"** (`--color-whatsapp`).
- **Configuração do número:** `whatsappNumber` definido em `src/config/store.json` (com normalização para dígitos e tratamento amigável caso o campo esteja vazio/inválido). Por se tratar de um site estático público e links `wa.me/`, o número é intencionalmente público no JSON do template.
- **Formato das mensagens (`encodeURIComponent`):**
  - **Sacola (`CartDrawer`):**
    - 1 item: `Oi, me interessei no produto [PRODUTO 1]. Podemos negociá-lo?`
    - Múltiplos itens: `Oi, me interessei nos produtos [PRODUTO 1], [PRODUTO 2], [PRODUTO 3]. Podemos negociá-los?`
  - **Página de detalhe (botão direto):**
    - `Oi, me interessei no produto [PRODUTO] ([URL_DA_PECA]). Podemos negociá-lo?`

---

## 6. O Que Fica a Cargo do Construtor

- Escolha da biblioteca de ícones (ex.: `lucide-react`) e configuração do TanStack Router (code-based routes ou file-based plugin).
- Design detalhado dos componentes de mockup/placeholder visual para Hero, Categorias, Galeria e Sobre, garantindo harmonia com a paleta quente e leitura clara.
- Implementação do parser de JSON tolerante a comentários (`//` e `/* */` fora de strings) e tratamento de fallback de imagens.
- Redação de placeholders/textos iniciais para os 7 itens baseados nos arquivos em `src/products/images/`, configuração inicial em `src/config/store.json` e `vercel.json` para rewrite SPA na Vercel.
