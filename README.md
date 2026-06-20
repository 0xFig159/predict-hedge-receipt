# Predict Hedge Receipt

> One-click BTC/SUI downside protection via DeepBook Predict.
> Mint a verifiable HedgeReceipt — track premium, protection range, and settlement PnL.

**Track:** DeepBook · **Network:** Sui Testnet

## Architecture

```
predict-hedge-receipt/
├── app/              # React frontend (vp + Bun)
├── contracts/        # Move smart contract
├── scripts/          # Deploy & seed scripts
├── doc/              # Project docs
└── README.md
```

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) >= 1.3
- [Sui CLI](https://docs.sui.io/guides/developer/install-sui) >= 1.73
- Sui Testnet gas (get from [Sui Faucet](https://faucet.sui.io/))

### 1. Install dependencies

```bash
cd app && bun install
```

### 2. Build the Move contract

```bash
cd contracts && sui move build && sui move test
```

### 3. Deploy to Testnet

```bash
cd ../app && bun run testnet:deploy
```

Copy the Package ID from `app/deployments/testnet.json`.

### 4. Configure

```bash
cp .env.template .env
# Edit .env and set VITE_PACKAGE_ID=<your-package-id>
```

### 5. Seed demo data

```bash
bun run testnet:seed
```

### 6. Start dev server

```bash
bun run dev
```

Open [http://localhost:31724](http://localhost:31724)

## Verification

```bash
bun install          # Dependencies install cleanly
bun run build        # TypeScript + Vite build passes
bun run testnet:deploy  # Outputs Package ID on Testnet
bun run testnet:seed    # Creates demo hedge receipt
bun run dev          # Dev server on port 31724
```

## Contract

**Module:** `hedge_receipt::hedge_receipt`

**Struct:** `HedgeReceipt { owner, exposure, exposure_coin, hedge_market, premium, protection_low, protection_high, pnl_status, created_at, settled_at }`

**Functions:**
- `create_hedge()` — Mint a new hedge receipt
- `settle_hedge()` — Settle and record PnL
- `transfer_to_owner()` — Transfer receipt ownership

**Events:** `HedgeCreated`, `HedgeSettled`

## Pages

| Route | Page | Purpose |
|-------|------|---------|
| `/` | Landing | Project overview, testnet status |
| `/console` | Console | Input exposure → recommend hedge → mint receipt → view PnL |
| `/evidence` | Evidence | Package ID, transaction lookup, contract source |
| `/submission` | Submission | Hackathon submission materials |

## Theme

Institutional Hedge — deep blue financial terminal, gold protection arc, clear cost/protection/PnL three-column layout.

## License

MIT
