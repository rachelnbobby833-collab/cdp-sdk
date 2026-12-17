# Monad contract verification (Hardhat)

Standalone Hardhat project for compiling and verifying contracts on **Monad mainnet**
(chain ID 143). Verification is submitted to BlockVision's Sourcify service and the
verified source appears on **MonadVision** (the BlockVision Monad explorer).

This is a tooling project — it is not part of the CDP SDK packages and is not built
by the TypeScript workspace.

## Setup

```bash
cd hardhat
npm install
```

Put the source of the deployed contract under `contracts/` (delete the placeholder
`Counter.sol` first). The compiler settings in `hardhat.config.ts` must match the
ones used at deployment — compiler version, optimizer, `evmVersion` and
`metadata.bytecodeHash` — otherwise verification fails with a bytecode/metadata
mismatch.

## RPC endpoint

Copy `.env.example` to `.env` and set your BlockVision Monad mainnet RPC URL:

```
MONAD_RPC_URL=https://monad-mainnet.blockvision.org/v1/<your-api-key>
```

Without it the public `https://rpc.monad.xyz` is used. `.env` is gitignored.

Sanity check the network (prints chain ID 143 and the latest block):

```bash
npm run check:network
```

## Verify

```bash
npx hardhat verify --network monad \
  --contract contracts/Counter.sol:Counter \
  <address> \
  [...constructorArgs]
```

Example:

```bash
npx hardhat verify --network monad \
  --contract contracts/Counter.sol:Counter \
  0x60511f775dD4287a78d338a0727DF49363db5B33
```

After a successful run the contract is visible as verified at
`https://monadvision.com/address/<address>`.

## Check verified contracts (BlockVision API)

Set `BLOCKVISION_API_KEY` in `.env` (the same key embedded in the BlockVision RPC
URL) and run:

```bash
npm run check:verified
```

which calls:

```bash
curl --request GET \
  --url 'https://api.blockvision.org/v2/monad/verified/contracts?limit=20&ascendingOrder=true' \
  --header "x-api-key: $BLOCKVISION_API_KEY"
```

## Notes

- Verification submission goes to `https://sourcify-api-monad.blockvision.org/`
  (the trailing slash matters). `etherscan` is disabled because no Etherscan API
  key is needed.
- BlockVision's REST API (`https://api.blockvision.org/v2/monad/verified/contracts`)
  is a read-only listing of verified contracts and requires an `x-api-key` header;
  it is not used for submitting verification.
- If the transaction just confirmed, wait ~10–15 seconds before verifying.
- A reported verification error can be misleading; check the MonadVision address
  page to confirm the result.
