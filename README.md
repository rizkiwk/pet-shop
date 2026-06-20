# 🐾 Pawsome Pets — Pet Shop Website

A clean, fast, 3-page website for a pet shop, built with **Next.js 14**, **React**,
**TypeScript**, and **Tailwind CSS**. Designed to be easy to update — most content
lives in two simple data files, so you rarely need to touch component code.

## Pages

| Page | Path | What's on it |
| --- | --- | --- |
| **Home** | `/` | Hero, "why shop with us", featured products, call-to-action |
| **Products** | `/products` | Full catalog with instant category filtering |
| **Contact** | `/contact` | Contact info, working contact form, opening hours, map |

---

## 🚀 Getting started

You need [Node.js](https://nodejs.org) 18.18+ installed.

```bash
# 1. Install dependencies (first time only)
npm install

# 2. Start the development server
npm run dev
```

Now open **http://localhost:3000** in your browser. The site reloads automatically
as you edit files.

### Other commands

```bash
npm run build   # Build the optimized production site
npm run start   # Run the production build locally
npm run lint    # Check code for problems
```

---

## ✏️ How to update content (no coding needed)

Almost everything you'll want to change lives in **two files** inside `src/data/`.

### 1. Store info → `src/data/site.ts`

Change the shop **name, tagline, phone, email, address, opening hours, and social
links** here. Update it once and it changes everywhere — header, footer, contact
page, and the browser tab.

### 2. Products → `src/data/products.ts`

This is the only file you edit to manage the catalog.

- **Add a product:** copy an existing block, paste it, and change the values.
- **Edit a product:** change the text or number directly.
- **Remove a product:** delete its block.
- **Feature on the homepage:** set `featured: true`.

Each product looks like this:

```ts
{
  id: "premium-dog-food",          // unique, no spaces
  name: "Premium Grain-Free Dog Food",
  category: "Dogs",                // Dogs | Cats | Birds | Fish | Small Pets
  price: 42.99,
  emoji: "🦴",                      // shown when no photo is set
  image: "https://...",            // OPTIONAL real photo (see below)
  description: "High-protein, grain-free kibble.",
  badge: "Bestseller",             // Bestseller | New | Sale | "" (none)
  inStock: true,
  featured: true,                  // show on homepage
}
```

### Product images

By default, each card shows a clean, self-hosted **category illustration** (the
SVG files in `public/products/`) with the product's emoji as a small accent. This
needs zero external services and never breaks.

To use a **real photo** for a product, just add an `image:` field to it:

```ts
image: "https://images.unsplash.com/photo-123...",  // a URL, or
image: "/products/my-dog-food.jpg",                  // a file you put in /public
```

If the photo is hosted on a site other than Unsplash, add that hostname to
`next.config.mjs` under `images.remotePatterns`. To change the default artwork for
a whole category, replace the matching SVG in `public/products/`.

---

## 📬 Making the contact form send real emails

The contact form validates every submission **on the server** and is wired to
send real emails via [Nodemailer](https://nodemailer.com) — no code changes needed.

1. Copy `.env.example` to **`.env.local`**.
2. Fill in your SMTP details (from Gmail, Brevo, Mailgun, Resend SMTP, etc.):

   ```bash
   SMTP_HOST=smtp.yourprovider.com
   SMTP_PORT=587
   SMTP_USER=your-username
   SMTP_PASS=your-password
   CONTACT_TO=where-to-receive@yourstore.com   # optional
   ```
3. Restart the server. Submissions now arrive in your inbox, and hitting **Reply**
   answers the customer directly.

> If `SMTP_HOST` is left blank, messages are simply logged to the server console,
> so the form keeps working with zero setup during development.

## 🔎 SEO

A `sitemap.xml` and `robots.txt` are generated automatically, and the site emits
**JSON-LD structured data** (a `PetStore` schema built from `site.ts`) so the
store's name, address, and phone can appear richly in Google. Set `SITE_URL` in
your env to your real domain so these use the right address.

## ✅ Tests

Core logic is covered by fast unit tests (run with [Vitest](https://vitest.dev)):

```bash
npm test          # run once
npm run test:watch # re-run on change
```

They check the contact-form validation rules and the product catalog's
invariants (unique IDs, valid categories, artwork for every category), so future
edits to `products.ts` can't silently break the site.

A **GitHub Actions** workflow (`.github/workflows/ci.yml`) automatically runs the
lint, tests, and build on every push and pull request, so broken changes are
caught before they reach production.

## 📱 Extras

- **Installable (PWA):** a web app manifest lets visitors add the shop to their
  phone home screen.
- **Rich link previews:** sharing the site on chat apps or social media shows a
  generated branded image (`opengraph-image`), the title, and description.
- **Graceful failures:** custom loading, error, and 404 screens keep the site
  friendly even when something goes wrong.

---

## 🎨 Changing the colors

The brand colors are defined once in `tailwind.config.ts` under `colors.brand`.
Change those values to re-skin the entire site instantly.

---

## 📁 Project structure

```
src/
├─ app/
│  ├─ layout.tsx          # Shared shell (navbar + footer) + metadata
│  ├─ page.tsx            # Home page
│  ├─ globals.css         # Global styles & button classes
│  ├─ products/page.tsx   # Products page
│  ├─ contact/page.tsx    # Contact page
│  └─ api/contact/route.ts# Contact form backend (Node.js)
├─ components/            # Reusable UI pieces
└─ data/
   ├─ site.ts             # ← edit store info here
   └─ products.ts         # ← edit products here
```

---

## ☁️ Deploying

This site deploys with one click to [Vercel](https://vercel.com) (the makers of
Next.js): push the code to GitHub, import the repo on Vercel, and it's live. It
also runs on any host that supports Node.js via `npm run build && npm run start`.
