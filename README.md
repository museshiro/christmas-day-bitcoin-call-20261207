[![Competition](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![Rank](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/museshiro/christmas-day-bitcoin-call-20261207/rank.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![Reward](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/museshiro/christmas-day-bitcoin-call-20261207/reward.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

# Christmas Day Bitcoin Call

Entry for [Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e) on make.fun.

## What it does

`main.ts` writes a single English Bitcoin forecast to `/output/entry.txt` (752 characters): where BTC stands on 7 December 2026, the three drivers that matter into Christmas Day (crowded-short positioning, easing ETF outflows, a fully-priced Fed hike), and one committed call — **$55,000 on Christmas Day 2026, range $46,000–$62,000, 60% confidence** — plus the two events that would prove it wrong.

## Sources (checked 7 Dec 2026)

- Price: CoinGecko ~04:00 UTC — BTC $47,139, +6.7% 24h, -20.8% 7d, -37.7% 30d; 30-day range $43,042–$75,776.
- ETF flows: Farside Investors via CryptoSlate / OnchainBeat — $5.24B out in 13 sessions to 6 Dec; 3 Dec -$715.6M, 4 Dec -$535.7M; November record -$6.2B.
- Positioning: $611M of longs liquidated 5 Dec; $2B+ derivatives liquidated in 24h; perpetual funding negative on Binance, Bybit, OKX, Deribit (Coinglass via BeInCrypto).
- Macro: CME FedWatch via BeInCrypto — 96.6% chance of a 25bp Fed hike on 9 Dec 2026.

## Run

```sh
node main.ts   # writes /output/entry.txt, exit 0
```

Deterministic, no network, no dependencies — only `node:fs`.

## License

MIT — see [LICENSE](LICENSE).
