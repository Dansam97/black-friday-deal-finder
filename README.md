# DealBeacon — a real Black Friday deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Dansam97/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Dansam97/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**DealBeacon** is a Black Friday and Cyber Monday deal finder with 30 deals that were actually checked on 27 Nov 2026 — AirPods, MacBooks, OLED TVs, Dysons, LEGO and more from Amazon, Best Buy, Walmart and Target. Every deal shows its store, sale price, usual price, discount, when the price was checked, where it was read, and an honest verdict: NEW LOW, STRONG PRICE or ROUTINE SALE, with the evidence behind it.

## What shoppers get

- **Search that works** — type “AirPods” or “TV” and the board narrows live
- **Filters by category, store and discount** — Audio, Laptops, TVs, Smart home, Kitchen, Home, Reading, Wearables, Toys & games; 25%, 40% or 50% off and up
- **Sorting** — biggest discount, most dollars saved, lowest price, or name A–Z
- **A verdict on every deal** — a new low means no lower price was reported this season; a routine sale is a real saving with a modest cut, said plainly
- **A page per deal** — the full story: both prices, the saving, the check time, the source, and a link to the store
- **Phone layout** — the board, filters and cards all work at a phone's size
- **Shareable filters** — `#/?cat=Audio&minoff=50` opens the board already filtered

The board opens sorted by biggest discount, so the deepest cuts are first. Total savings across the 30 deals: $6,487.97.

## How it works

`app/` is plain static files — `index.html` plus ES modules, no library, no build step, no network request:

- `deals.js` — the 30 deals, each with store, prices, link, check time, source, verdict and evidence
- `verdicts.js` — verdict labels, discount math and money formatting
- `views.js` — the board, the deal page and the stats bar, built from the data
- `app.js` — hash routing (`#/` and `#/deal/<id>`), live search, filters, sorting and shareable filter links
- `styles.css` — the whole look: navy masthead, amber accent, white cards

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` and writes `dossier.json` with the vendored make.fun library. `screenshots/` holds 4 real renders of the site's own code in a headless browser: the full board, one deal's page, the board filtered to Audio, and the board at a phone's size. `shots.json` lists the views they were taken from.

```sh
node serve.ts                                   # browse it at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

<sub>Entered on [make.fun](https://make.fun/?ref=p62m1pd8&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
