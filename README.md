# Security System Builder

A responsive, data-driven React (Next.js App Router) prototype of a multi-step home
security bundle builder with a live order-review panel, built to match the
"Frontend Test Figma" design.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build:

```bash
npm run build
npm start
```

## Architecture

- `data/products.json` — the entire catalog (steps, products, variants, shipping,
  guarantee copy) plus each item's seeded starting quantity/variant. Nothing about
  products is hardcoded in a component; every card and review line renders from this
  file.
- `types/` — shared TypeScript types for products, variants, steps, and review data.
- `context/BuilderContext.tsx` + `hooks/` — all builder state (quantities per
  product/variant, active variant per product, which step is open) lives in one
  context, with `lib/calculations.ts` doing the derived math (line totals, "N
  selected" counts, grand total) and `lib/persistence.ts` handling localStorage.
- `components/accordion`, `components/product`, `components/review`,
  `components/layout` — presentational components composed from that state.

## Decisions & tradeoffs

- **Font**: the design uses Gilroy, which isn't available as a free/self-hostable
  Google Font. I substituted **Plus Jakarta Sans** via `next/font/google` as the
  closest-weighted geometric sans available without a commercial license.
- **Step 4 ("Add extra protection")**: the source Figma file has an open design
  comment thread noting this step was "fully wired up but no product was ever
  specified for it," with the designer suggesting the Wyze MicroSD Card as a
  reasonable filler. I used that suggestion — it also matches the pre-seeded
  "Accessories" line already shown in the review panel.
- **Plan step**: "Cam Unlimited" isn't a physical product, so it has no image and no
  quantity stepper — it's a single select/deselect toggle instead (quantity 0 or 1).
  The review panel doesn't show a stepper for it either, matching the design (the
  plan row there has no add/remove control).
- **Wyze Cam Pan v3 pricing**: the source design has an internal inconsistency — the
  product card shows a per-unit price of $39.98/$34.98 (consistent with its own
  "Save 12%" badge), but the review panel's line for the same product at the same
  seeded quantity (2) shows $57.98/$47.98, which only reconciles at a per-unit price
  of $28.99/$23.99. The overall bundle total, pre-discount total, and savings
  callout shown in the design all sum correctly *only* using the second number. Since
  the totals must recalculate correctly as quantities change (a hard requirement), I
  used $28.99/$23.99 as that product's canonical price everywhere. That keeps the
  grand total, savings, and every other line pixel-exact to the design, at the cost
  of that one card's per-unit price label not matching the design's literal (but
  internally-inconsistent) pixel value.
- **Variant swatches**: there are no separate product photos per color (e.g. no grey
  or black photography for the cameras), so each variant chip's swatch is a solid
  color circle using that variant's brand tone rather than a per-color photo.
- **Tablet layout (Frame 1736)**: the Figma file's own comment thread explicitly says
  this frame is "just a suggested tablet layout... you can ignore this entire layout
  as long as your submission is fully responsive." I did — the ~640–1279px range
  uses a 2-column card grid with the review panel stacked below the builder, rather
  than reproducing that frame's inconsistent image sizing.
- **Financing line** ("as low as $X/mo"): shown as `subtotal / 12`, a simple,
  live-updating estimate. The real Affirm-style monthly figure in the design implies
  an APR calculation that can't be reverse-engineered from a single static value, so
  this is intentionally approximate/decorative rather than pixel-matched.

## What isn't finished

- The "Learn More" links and Checkout button are non-functional placeholders, as
  the brief specifies.
- No automated tests were added given the scope of the exercise; verification was
  done manually across desktop/tablet/mobile widths plus a full interaction pass
  (variant switching, quantity sync, accordion, persistence).
