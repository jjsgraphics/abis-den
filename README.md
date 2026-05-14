# Abi's Den

Personal website for [Abi's Den](https://www.youtube.com/@AbisDen) — sewing tutorials, classes, and 1-to-1 support.

Built with **Astro 5** + **Sanity CMS** + **Tailwind CSS** + **Resend**, deployed to **Vercel**.

---

## What's in here

```
abis-den/
├── public/                  Static files (favicon)
├── schemas/                 Sanity content schemas
│   ├── singletons/          Pages with one instance (home, about, etc.)
│   ├── documents/           Multi-instance content (projects)
│   └── objects/             Reusable nested types (classes, downloads)
├── src/
│   ├── components/          Astro components (Nav, Footer, HeroCarousel, etc.)
│   ├── layouts/             Base HTML layout
│   ├── lib/                 Sanity client, GROQ queries, TypeScript types
│   ├── pages/               Routes
│   │   ├── api/contact.ts   Contact form handler (Resend)
│   │   └── ...              All the page routes
│   └── styles/global.css    Global CSS + Tailwind
├── astro.config.mjs         Astro + integrations config
├── sanity.config.ts         Sanity Studio config (embedded at /studio)
└── tailwind.config.mjs      Design tokens (colours, fonts, shadows)
```

---

## Getting started locally

You'll need **Node.js 20+** and **npm**.

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Sanity (free tier is fine)

1. Go to [sanity.io/manage](https://www.sanity.io/manage) and sign in (free).
2. Click **Create new project**. Name it "Abi's Den". Use **`production`** as the dataset name.
3. Copy the **Project ID** from the project's dashboard.
4. Add CORS origins:
   - **Manage → API → CORS origins → Add CORS origin**
   - Add `http://localhost:4321` (allow credentials: yes)
   - When you deploy, also add your live URL (e.g. `https://abisden.com`)

### 3. Set up Resend (for contact forms)

1. Sign up at [resend.com](https://resend.com) (free — 3,000 emails/month).
2. Verify the domain you want to send from (e.g. `abisden.com`). Resend will give you DNS records to add.
3. Go to **API Keys** and create one with "Sending access".

### 4. Configure environment variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

Edit `.env`:

```env
SANITY_PROJECT_ID=your-actual-project-id
SANITY_DATASET=production

RESEND_API_KEY=re_xxxxxxxx
CONTACT_EMAIL=hello@abisden.com         # where you'll receive form submissions
CONTACT_FROM_EMAIL=forms@abisden.com    # must be a verified domain in Resend

SITE_URL=http://localhost:4321
```

### 5. Run the site

```bash
npm run dev
```

The site is at **http://localhost:4321**.
The Studio is at **http://localhost:4321/studio**.

### 6. Add your first content

In the Studio:

1. **Site settings** — fill in social links and the marquee strip items
2. **Home page** — add at least one hero photo (you can add more later — the carousel will auto-rotate through them all)
3. **About page** — add a photo and write the bio
4. **Classes page** — add at least one class
5. **1-to-1 support page** — already pre-filled with sensible defaults; tweak if you like
6. **Contact page** — pre-filled
7. **Projects** — add a few projects to populate the homepage and `/projects` grid

The site reads from Sanity at request time (or build time, for project pages), so most changes appear within ~60 seconds of publishing.

---

## Deploying to Vercel

### One-time setup

1. Push this code to GitHub.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, import the repo.
3. Vercel will auto-detect Astro. Don't change the build settings.
4. Add the environment variables (the same ones from `.env`):
   - `SANITY_PROJECT_ID`
   - `SANITY_DATASET`
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
   - `CONTACT_FROM_EMAIL`
   - `SITE_URL` (your live URL, e.g. `https://abisden.com`)
5. Click **Deploy**.

### Add the live URL to Sanity CORS

Once deployed, go back to [sanity.io/manage](https://www.sanity.io/manage) → your project → **API → CORS origins** and add your Vercel URL. Otherwise the embedded Studio at `/studio` won't work in production.

### Custom domain

In Vercel: **Project → Settings → Domains → Add**. Follow the DNS instructions Vercel gives you.

---

## How content updates work

- **Projects, classes, photos, copy**: edit in the Studio, hit publish. Changes go live within ~60 seconds (Sanity CDN caches that long).
- **Project pages**: pre-rendered at build time. To get a new project live immediately, redeploy on Vercel (or it'll happen automatically the next time you push code).
- **Hero carousel**: just add or reorder images in **Home page → Hero photos**. The carousel auto-adjusts to however many images are there. One photo = static. Two or more = auto-advancing carousel with indicator dots and swipe support.

---

## Common tweaks

### Changing the colour palette

Edit `tailwind.config.mjs` (the `colors` block) and `src/styles/global.css` (the `:root` CSS variables). Keep them in sync — Tailwind uses the config, but a few inline styles (shadows, blobs) use the variables.

### Changing fonts

Edit the `@import` line at the top of `src/styles/global.css` and the `fontFamily` in `tailwind.config.mjs`.

### Adding a new page

1. Create `src/pages/whatever.astro`
2. (Optional) Add a singleton in `schemas/singletons/whatever.ts` and register it in `schemas/index.ts` and the `SINGLETONS` array in `sanity.config.ts`
3. Add a query in `src/lib/queries.ts`
4. Link to it from `Nav.astro`

### Changing the contact form recipient

Just update `CONTACT_EMAIL` in your env vars. No code change needed.

---

## Tech notes / gotchas

- **Hybrid rendering**: most pages are statically generated; the Studio and `/api/contact` are server-rendered.
- **Sanity Studio is embedded** at `/studio`, so there's only one deployment to worry about.
- **The site works without Sanity**: until you add content, you'll see sensible placeholder copy. This means you can deploy first and add content later.
- **Honeypot anti-spam**: contact forms have a hidden `_honey` field. Bots fill it; humans don't. Submissions with it filled are silently discarded.
- **Image optimisation**: Sanity's CDN auto-serves WebP/AVIF where supported and resizes on the fly.
- **No analytics by default**: add Plausible / Fathom / Vercel Analytics if you want tracking.

---

## Useful commands

```bash
npm run dev        # Dev server
npm run build      # Production build
npm run preview    # Preview the production build locally
npm run typecheck  # TypeScript check
```

---

## Help

If something breaks:

- **Astro / build errors**: check `node_modules` is installed, then `rm -rf .astro && npm run dev`
- **Sanity Studio not loading**: check CORS origins in [sanity.io/manage](https://www.sanity.io/manage)
- **Contact form not sending**: check Resend dashboard for errors, verify `CONTACT_FROM_EMAIL` is on a verified domain
- **Images not showing**: check the project ID in `.env` matches Sanity exactly

Hosted by Vercel · Content via Sanity · Mail via Resend.
