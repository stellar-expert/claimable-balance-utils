# @stellar-expert/claimable-balance-utils

> Utilities for Stellar claimable balances

## Installation

```sh
pnpm add @stellar-expert/claimable-balance-utils
```

Requires `@stellar/stellar-sdk` as a peer dependency.

## Usage

### `getClaimableBalanceClaimStatus(claimant, pointInTime)`

Detects the status of a claimable balance at any given point in time based on claim conditions.

- `claimant` {Claimant} - Claimant condition with destination and predicate
- `pointInTime` {string|Date} - Specific point in time (`now` by default)

Returns `'available'|'pending'|'expired'|'unfeasible'`

### `xdrParseClaimant(claimant)`

Parses claimable balance condition and returns a formatted human-friendly predicate.

- `claimant` {Claimant} - Claimant condition with destination and predicate

Returns `{predicate: String, destination: String}`

## License

MIT
