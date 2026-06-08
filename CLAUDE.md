# Colmeia — Spec para Claude Code
## Next.js 14 + Stripe + Supabase

> Cole este arquivo como contexto inicial no Claude Code (`claude --context colmeia-nextjs-spec.md`)
> ou use `CLAUDE.md` na raiz do projeto para que o Claude Code leia automaticamente.

---

## 1. Visão geral do projeto

Converter a landing page estática da **Colmeia** (marca brasileira de streetwear + smoking shop) em um e-commerce funcional com Next.js 14 (App Router), Stripe Checkout e Supabase como banco de produtos/pedidos.

**Stack:**
- Next.js 14 com App Router e TypeScript
- Tailwind CSS (manter design tokens do HTML original)
- Stripe Checkout (modo `payment`) com suporte a desconto Pix via metadata
- Supabase (PostgreSQL) para catálogo de produtos e pedidos
- Vercel para deploy

---

## 2. Design system — tokens a preservar

Converter as CSS variables originais para `tailwind.config.ts`:

```ts
// tailwind.config.ts
colors: {
  paper:      'oklch(0.971 0.012 95)',
  'paper-2':  'oklch(0.945 0.015 92)',
  ink:        'oklch(0.205 0.012 110)',
  'ink-soft': 'oklch(0.38 0.012 110)',
  honey:      'oklch(0.80 0.135 78)',
  'honey-deep':'oklch(0.70 0.145 64)',
  hemp:       'oklch(0.60 0.075 142)',
}
```

**Fontes:** Archivo (headings, display, 900/800/700) + Space Grotesk (body, 400/500/600). Adicionar via `next/font/google`.

**Padrão de botões:**
- `btn--solid`: fundo ink, texto paper → hover honey-deep
- `btn--honey`: fundo honey → hover honey-deep
- `btn--ghost`: borda ink, transparente → hover fundo ink

---

## 3. Estrutura de pastas

```
app/
  layout.tsx                  # topbar + header + footer + providers
  page.tsx                    # landing page (hero, marquee, produtos, coleções, feature, about, benefits, newsletter)
  produtos/
    page.tsx                  # listagem com filtro por categoria
    [slug]/
      page.tsx                # página de produto individual
  carrinho/
    page.tsx                  # resumo do carrinho (client component)
  checkout/
    sucesso/page.tsx          # página pós-pagamento
    cancelado/page.tsx
  api/
    checkout/route.ts         # POST → cria Stripe Checkout Session
    webhook/route.ts          # POST → Stripe webhook (atualiza pedido no Supabase)
    newsletter/route.ts       # POST → salva e-mail no Supabase

components/
  layout/
    TopBar.tsx
    Header.tsx
    MobileNav.tsx
    Footer.tsx
  home/
    Hero.tsx
    Marquee.tsx
    ProductGrid.tsx
    CollectionSplit.tsx
    FeatureHero.tsx           # bloco Tênis Hemp
    StorySection.tsx
    BenefitsBar.tsx
    InstagramStrip.tsx
    Newsletter.tsx
  product/
    ProductCard.tsx
    ProductDetail.tsx
    ColorSwatch.tsx
    FavoriteButton.tsx
  ui/
    AgeGate.tsx               # modal "Você tem 18+?"
    Button.tsx
    HexImage.tsx              # imagem com clip-path hexagonal

lib/
  stripe.ts                   # instância Stripe server-side
  supabase.ts                 # client Supabase
  cart.ts                     # lógica de carrinho (Zustand ou Context)

types/
  product.ts
  order.ts
```

---

## 4. Banco de dados — Supabase

### Tabela `products`
```sql
create table products (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  category    text not null,           -- 'clothing' | 'smoking' | 'tenis'
  price       numeric(10,2) not null,
  price_pix   numeric(10,2),           -- 5% off
  price_was   numeric(10,2),           -- riscado
  tag         text,                    -- ex: '-23%', 'Herói', 'NOVO'
  images      text[],                  -- array de URLs
  colors      jsonb,                   -- [{label, value (oklch)}, ...]
  in_stock    boolean default true,
  stripe_price_id text,               -- price_id do Stripe
  created_at  timestamptz default now()
);
```

### Tabela `orders`
```sql
create table orders (
  id                  uuid primary key default gen_random_uuid(),
  stripe_session_id   text unique not null,
  status              text default 'pending',   -- pending | paid | cancelled
  amount_total        numeric(10,2),
  customer_email      text,
  items               jsonb,
  created_at          timestamptz default now()
);
```

### Tabela `newsletter`
```sql
create table newsletter (
  id         uuid primary key default gen_random_uuid(),
  email      text unique not null,
  created_at timestamptz default now()
);
```

---

## 5. Integração Stripe

### `lib/stripe.ts`
```ts
import Stripe from 'stripe'
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
})
```

### `app/api/checkout/route.ts`
```ts
import { stripe } from '@/lib/stripe'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { items } = await req.json()
  // items: [{ stripe_price_id, quantity }]

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: items.map((item: any) => ({
      price: item.stripe_price_id,
      quantity: item.quantity,
    })),
    payment_method_types: ['card'],
    success_url: `${process.env.NEXT_PUBLIC_URL}/checkout/sucesso?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/checkout/cancelado`,
    metadata: {
      source: 'colmeia-web',
    },
  })

  return NextResponse.json({ url: session.url })
}
```

### `app/api/webhook/route.ts`
Escutar `checkout.session.completed`:
- Atualizar `orders.status` para `'paid'`
- Decrementar estoque se implementado
- Enviar e-mail de confirmação (opcional via Resend)

```ts
import { stripe } from '@/lib/stripe'
import { supabase } from '@/lib/supabase'
import { headers } from 'next/headers'

export async function POST(req: Request) {
  const body = await req.text()
  const sig = headers().get('stripe-signature')!
  const event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    await supabase.from('orders').update({ status: 'paid' })
      .eq('stripe_session_id', session.id)
  }

  return new Response('ok')
}
```

---

## 6. Gerenciamento de carrinho

Usar **Zustand** (client-side, persistido em localStorage):

```ts
// lib/cart.ts
interface CartItem {
  id: string
  name: string
  price: number
  price_pix?: number
  image: string
  stripe_price_id: string
  quantity: number
}
```

- `useCartStore` com `addItem`, `removeItem`, `updateQuantity`, `clearCart`
- Ícone de carrinho no header com badge de quantidade
- Drawer lateral ou página `/carrinho`

---

## 7. Componentes críticos

### `AgeGate.tsx`
- Modal fullscreen com backdrop blur
- Persiste confirmação em `sessionStorage`
- Botões: "Sair" (→ google.com) e "Sim, tenho 18+"

### `HexImage.tsx`
```tsx
// clip-path hexagonal conforme original
<div style={{ clipPath: 'polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)' }}>
  <Image src={src} alt={alt} fill className="object-cover" />
</div>
```

### `Marquee.tsx`
- Animação CSS `translateX(-50%)` infinita
- Conteúdo duplicado para loop suave
- Texto: `Tênis Hemp ✦ Colmeia Clothing ✦ Smoking Shop ✦ Potes UV ✦ Piteiras de Vidro ✦ Dichavadores`

### `ProductCard.tsx`
Props: `name`, `category`, `price`, `price_was?`, `price_pix?`, `tag?`, `image`, `slug`
- Hover: `translateY(-6px)` + shadow
- Botão favorito (coração) — estado local
- Badge de tag (ex: `-23%`, `Herói`)

### `FeatureHero.tsx` (Tênis Hemp)
- Fundo ink (dark)
- Texto à esquerda: eyebrow + título + descrição + swatches de cor + CTA
- Imagem à direita com aspect-ratio 1:1

---

## 8. Seções da landing page (ordem)

1. `<AgeGate />` — verificação de idade (modal)
2. `<TopBar />` — "Frete grátis acima de R$199 · 5% OFF no Pix · Enviamos para todo o Brasil"
3. `<Header />` — nav sticky com blur, logo SVG hexagonal, carrinho, hamburger mobile
4. `<Hero />` — headline "Feito na colmeia. Vivido na rua.", imagem hexagonal, badge NOVO HEMP 2026, price-tag flutuante, meta stats (+12k pedidos, 4.9★, 100% nacional)
5. `<Marquee />` — faixa ink com scroll infinito
6. `<ProductGrid />` — 4 produtos em destaque (seção `#clothing`)
7. `<CollectionSplit />` — dois banners: Colmeia Clothing + Smoking Shop
8. `<FeatureHero />` — destaque Tênis Hemp (`#tenis`), 3 swatches de cor
9. `<StorySection />` — 2 imagens hexagonais + texto da marca (`#sobre`)
10. `<BenefitsBar />` — 4 cards: Frete grátis, 5% Pix, Compra segura, Suporte WhatsApp
11. `<InstagramStrip />` — 6 imagens linkando para @colmeiabr
12. `<Newsletter />` — fundo honey, captura de e-mail via `/api/newsletter`
13. `<Footer />` — grid 4 colunas, redes sociais, CNPJ, aviso 18+

---

## 9. Variáveis de ambiente

```env
# .env.local
NEXT_PUBLIC_URL=http://localhost:3000

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
```

---

## 10. Responsividade

Breakpoints do original a reproduzir em Tailwind:

| Breakpoint | Mudanças |
|---|---|
| `< 980px` | Hero em coluna única · grid produtos 2×2 · feature sem coluna · bene 2×2 · insta 3×2 |
| `< 680px` | Nav oculta → burger · splits em coluna · news padding reduzido · section padding 60px |

---

## 11. Comandos para iniciar o Claude Code

```bash
# 1. Criar projeto
npx create-next-app@latest colmeia --typescript --tailwind --app --src-dir=false

# 2. Entrar na pasta e iniciar Claude Code
cd colmeia
claude

# 3. Dentro do Claude Code, referenciar este spec:
# /init  →  cole o conteúdo deste arquivo como CLAUDE.md
```

**Prompt sugerido para primeira tarefa:**

```
Leia o CLAUDE.md e implemente a estrutura completa de pastas conforme a seção 3,
o design system no tailwind.config.ts (seção 2), e os componentes de layout
(TopBar, Header, MobileNav, Footer) fiel ao HTML de referência.
Não crie lógica de negócio ainda — apenas estrutura e componentes visuais.
```

---

## 12. Ordem de implementação recomendada

1. Setup: `tailwind.config.ts`, fontes, `globals.css` com reset e variáveis
2. Componentes de layout: `TopBar`, `Header`, `Footer`, `AgeGate`
3. Landing page seção por seção (ordem da seção 8)
4. Supabase: criar tabelas, seed com produtos do HTML
5. Páginas de listagem e produto individual
6. Carrinho (Zustand)
7. Integração Stripe: `/api/checkout`, `/api/webhook`
8. Páginas de sucesso/cancelamento
9. Newsletter `/api/newsletter`
10. Deploy Vercel + configurar webhook Stripe

---

*Gerado a partir do HTML `Colmeia.html` — v1 esboço landing page.*
