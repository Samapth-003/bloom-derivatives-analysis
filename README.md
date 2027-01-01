# Bloom Derivatives Analysis

Function 13 of Bloom, a set of separate tools for Indian markets. This one works entirely on its own.

Option chain, position builder, futures and expiry calendar for Indian index and share derivatives.

## What it does

- Option chain with implied volatility, delta, put-call ratio, max pain and expected move
- Position builder with profit at every price, breakevens, chance of profit and real Indian taxes and charges
- Option value calculator and implied volatility
- Futures carry, rollover share, and what price and open interest did together
- Expiry calendar that follows exchange holidays, with lot sizes by contract month
- Daily totals for expired series
- Reads NSE's daily F&O file and its option chain download as they are

## Use it

**On a phone, tablet or computer.** Serve this folder from any web host, GitHub Pages included, and open `index.html`. Your browser can install it to the home screen, and it keeps working offline. Files you load stay on your device.

**On your own computer.** With Node 22.13 or newer and nothing to install:

```sh
npm start        # opens a local server and prints its address
npm test
node cli.js src/sample.json
```

Opening `index.html` by double-clicking does not work, because browsers block script modules on `file://` pages. Use `npm start`.

**From code.**

```js
import { run } from "./src/index.js";
const { summary, records, notes } = run(input);
```

`input` is `{ contracts, quotes, underlying, expiry, ratePct }`. A contract is `{ underlying, kind: "call" | "put" | "future", expiry, strike, at, price, openInterest, openInterestChange, volume, previousClose, spot, lot }`, with open interest in units. `quotes` are function 01 records for the cash price. `option`, `impliedVol`, `strategy` and `expiries` can be imported on their own.

## Data

The page opens with sample data: invented companies, prices and events, always labelled. Load NSE's daily F&O bhavcopy or the option chain file from the NSE website.

## Rules and rates

`src/rules.js` holds lot sizes by expiry and expiry days, and `src/charges.js` holds taxes and fees by date. Exchanges change these by circular. Add a new dated entry and keep the old one.

## Files

| Path | Holds |
|---|---|
| `src/index.js` | The calculations. No network, storage or clock |
| `src/rules.js` | Dated rates and contract terms, each with its source |
| `src/page.js` | The page |
| `src/lib.js`, `src/kit.js`, `src/kit.css` | File reading, statistics, forms and charts |
| `shared/` | Unmodified copies of the Bloom contract files |
| `server.js` | Optional server for the Bloom dashboard (`POST /v2/run`) |
| `test/` | Tests, including published worked examples where there are any |

For study and record keeping. Not investment or tax advice. It places no orders.
