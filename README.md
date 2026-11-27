[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/FandeadAlter/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/FandeadAlter/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

Built for the [make.fun bounty "Build the best real Black Friday deal finder"](https://make.fun/c/black-friday-deal-finder-01) (black-friday-deal-finder-01, $250).

# Deal Verdict — Real Black Friday Deals, Checked 27 Nov 2026

A static deal-finder site of **21 real Black Friday 2026 deals** across **10 categories** and **4 stores** (Amazon, Best Buy, Walmart, Target), with **$3,749 of total savings** and **11 deals rated genuine lows**.

## What it does

- **Search** across product, store, and category.
- **Filter** by category, store, and discount band (20% / 30% / 40% / 50%+), plus a "genuine deals only" toggle.
- **Sort** by biggest discount, biggest dollar saving, or sale price.
- Every deal card shows the product, store, sale price, usual price, discount %, dollars saved, an honest verdict badge (**Genuine deal** / **Strong price** / **Check first**) with a one-line reason, the exact time the price was checked, the source, and a link to the product at its store.
- Works from static files only: no network request at runtime, no libraries, no build step. Phone layout included.

## How the deals were verified

Each price was read on **27 November 2026 (15:05–15:30 WIB)** from the store's own product page or from a deals source that names the store: 9to5Toys, 9to5Mac, Popular Science, CNN Underscored, DealNews, Slickdeals, MacRumors, and the stores' own pages (Best Buy SKUs, Walmart and Target product pages). The check time and source are printed on every card and listed in full in [DOSSIER.md](DOSSIER.md). No price was invented: deals whose price could not be verified were dropped (see DOSSIER.md for the dropped list).

Verdicts are honest, not flattering: two deals are labelled "Check first" — Beats Studio Pro at Amazon ($149) because Walmart lists the same pair at $99, and AirTag 2 ($23) because trackers disagree on whether $18 or $23 is the low.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Or any static server with `app/` at its root. Hand in with:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored `vendor/makefun-frontend.ts`. Two runs produce byte-identical output (verified).

## Layout

- `main.ts` — hand-in program (Node 22, stdlib only)
- `vendor/makefun-frontend.ts` — kit library, unchanged
- `app/index.html` — page shell
- `app/style.css` — all styling
- `app/app.js` — rendering, search, filters, sort
- `app/deals.js` — the 21 verified deals (runtime data)
- `app/deals.json` — the same data as JSON
- `screenshots/` — 4 real renders: desktop list, Audio filter, genuine-only phone view, biggest-savings sort
- `DOSSIER.md` — every deal with source URL, prices, check time, and how its verdict was reached
- `LICENSE` — MIT

## License

MIT — see [LICENSE](LICENSE).
