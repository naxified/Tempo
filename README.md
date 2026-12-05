# Tempo

The Tempo Cold Brew website: slow coffee for fast days. Six canned cold brews in three caffeine "tempos",
sold by the pack or as a Fridge Club subscription. Tempo is a fictional brand made as a design concept by Naxified.

Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4 and shadcn.

## Pages

| Route             | What it is                                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `/`               | Home: scroll-driven splash hero, flagship can, lineup, 18-hour method film, tempo cards, Fridge Club box builder, reviews, offer |
| `/cold-brew/[id]` | One flavor (black, oat, vanilla, cacao, half, double) with a WebGL can you can drag to turn                                      |
| `/checkout`       | Address, first box code and order summary                                                                                        |
| `/orders`         | Track or cancel an order with its number and email                                                                               |

## Run it locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Command          | What it does                    |
| ---------------- | ------------------------------- |
| `pnpm dev`       | Start the dev server            |
| `pnpm build`     | Build for production            |
| `pnpm start`     | Serve the production build      |
| `pnpm lint`      | Run ESLint                      |
| `pnpm typecheck` | Type check with TypeScript      |
| `pnpm test`      | Run the Vitest unit tests       |
| `pnpm format`    | Format everything with Prettier |

## How it is put together

- `src/styles/tempo-base.css` and `src/styles/tempo.css` are the design's CSS, ported rule for rule (Prettier skips them). `tempo-pages.css` styles checkout and orders.
- Fonts load through `next/font` and reach the CSS as variables (`--font-anton`, `--font-geist`, ...).
- Scroll scenes run in `requestAnimationFrame` through `useScrollFrame` and write transforms straight to the DOM. They stand still under reduced motion and on windows taller than 1400px.
- The product can is drawn by `src/lib/canGl.ts`: a blank can photo for the metal and lighting, with a 360 degree label wrapped on top. Without WebGL the flat can photo shows instead.
- The cart, the Fridge Club box and the list code live in `localStorage` under the `tempo1:` prefix.

## How data flows

component → `_action.ts` (server action, never throws) → `src/services/<feature>.services.ts` → `src/lib/httpClient.ts`.
The browser never sees the API address. Prices are worked out again by the API; the browser only sends flavors, pack sizes and quantities.

Leave `API_URL` empty to run the site as a design concept: the newsletter hands out the code `TEMPO25`, and checkout explains that it is not connected yet.

## Deploy on Vercel

Import the repo, keep the default Next.js settings, and set `API_URL` to the Tempo backend address.
