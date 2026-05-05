# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start dev server at localhost:3000
npm run build      # production build (also type-checks)
npm run lint       # ESLint
```

No test suite — this is an investor-demo MVP.

## Permissions

Run git, npm, npx, and Next.js commands without asking. Confirm before `rm -rf`, force push, or dropping data.

## Project Purpose

Investor-demo MVP for a B2B car consignment marketplace. Clickable prototype only — no real auth, payments, or auction engine. Goal: polished end-to-end narrative for fundraising pitches.

**Business model:** Platform operator holds title. Independent CA dealerships bid at wholesale auction, pay $400/mo rent while the car sits on their lot, then wire the winning bid + 2.5% when they sell retail. Dealer profit = retail price − winning bid − rent paid.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4 + shadcn/ui
- Recharts (dashboards, Phase 4)
- Lucide React (icons)
- Sonner (toasts)

## Architecture

**All data lives in `lib/seed.ts`** — a single typed seed file imported directly by server components. No database, no API routes. Server components read seed data directly.

```
lib/
  types.ts       — all TypeScript interfaces (Vehicle, Dealer, Bid, Contract, RentPayment, Persona, etc.)
  seed.ts        — PLATFORM constants + all seeded records + helper functions
  format.ts      — usd(), num(), pct(), relativeTime(), timeAgo()
  persona.ts     — localStorage read/write for persona switcher
  utils.ts       — shadcn cn() helper

components/
  persona-context.tsx   — React context + PersonaProvider (client component)
  top-bar.tsx           — sticky nav with persona switcher dropdown

app/
  layout.tsx            — root layout wraps everything in PersonaProvider + Toaster
  page.tsx              — public landing page
  auctions/page.tsx     — live auction browse (dealer view)
  auctions/[vehicleId]/ — auction detail page
  dashboard/page.tsx    — dealer's active lot inventory
  admin/page.tsx        — admin KPI dashboard
  admin/inventory/      — fleet-wide vehicle table
  dealers/page.tsx      — dealer roster
```

## Financial Model — Numbers Must Tie Out

All visible numbers derive from `PLATFORM` constants in `lib/seed.ts`:

| Constant | Value |
|---|---|
| Cars on lot | 2,500 |
| Monthly rent/car | $400 |
| Rent revenue | $1.0M/mo |
| Avg winning bid | $22K |
| Avg hold | 90 days |
| Cars sold/mo | ~833 |
| Platform take | 2.5% |
| Transaction revenue | ~$450K/mo |
| **Total MRR** | **~$1.15M** |
| GMV under management | $55M |
| MoM growth | 40% |

Never hardcode financial figures in page components — always derive from `PLATFORM_STATS` or `PLATFORM` constants.

## Seed Data

**25 vehicles** spread across all `VehicleStatus` states:
- 5 `auction_live` (with 4–8 bids each)
- 3 `auction_won` / `in_transit`
- 10 `on_lot` (days: 12, 22, 34, 44, 56, 71, 88, 95, 110, 118 — triggers day-75 nudge and day-120 countdown)
- 4 `sold` / `paid`
- 2 `returned` / `recalled`
- 1 `draft`

**10 dealers** — California independent dealerships with realistic names, license numbers, and contact info.

## Persona System

Three personas switchable via top-bar dropdown:
1. **Admin** — sees admin dashboard, fleet inventory, dealer roster
2. **Dealer: Bay Area Auto** (`dealer-001`) — sees own lot + live auctions
3. **Dealer: Sacramento Premier** (`dealer-002`) — sees own lot + live auctions

Persona is persisted in `localStorage` (key: `cl_persona`). The `PersonaProvider` wraps the entire app. Pages should use `usePersona()` to get `{ persona, setPersona }`. Currently dealer dashboard pages hard-code `dealer-001` — Phase 3 wires up the persona context.

## Vehicle Status Flow

```
draft → auction_live → auction_won → in_transit → on_lot → sold → paid
                                                         ↘ returned
                                                         ↘ recalled
```

Day 75: soft check-in nudge. Day 120: decision point (keep / return / buy out).

## Design System

- Dark navy base: `#0a0f1e` (background), `#0d1428` (cards)
- Electric blue accent: `#3b82f6`
- Emerald for positive signals, amber for warnings, red for critical
- All financial figures use `.tabular-nums` class
- shadcn/ui components for all interactive elements

## Build Order (Phases)

- **Phase 1** ✅ — Foundation (done)
- **Phase 2** — Auction detail page (hero screen with countdown, photo carousel, live bid panel)
- **Phase 3** — Dealer dashboard (persona-aware, inventory table with row coloring, rent ledger)
- **Phase 4** — Admin dashboard with Recharts (MRR area chart, stacked revenue, fleet donut)
- **Phase 5** — State transitions (clickable demo flow, time-skip debug button)
- **Phase 6** — Polish (empty states, loading shimmers, animations, mobile responsive)
