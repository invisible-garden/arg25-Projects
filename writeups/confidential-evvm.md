# Confidential EVVM, a technical write-up

Confidential EVVM took the second prize of the Arbitrum Stylus Tooling Residency bounty, Invisible Garden, Buenos Aires, October to November 2025. The project was built by Sebastian Lujan ([sebastianlujan](https://github.com/sebastianlujan)) and Artur Vargas ([ArturVargas](https://github.com/ArturVargas)).

**Links:** [Code](https://github.com/sebastianlujan/arg25-Projects/tree/invisible-zkevvm/invisible-zkevvm) · [EVVMCore on Arbitrum Sepolia](https://sepolia.arbiscan.io/address/0xd2c09694f325B821060560A13d538b5B51befC79) · [Litepaper](https://github.com/sebastianlujan/arg25-Projects/blob/invisible-zkevvm/invisible-zkevvm/stylus-contracts/litepaper/LITEPAPER.pdf) · [Submission PR #57](https://github.com/invisible-garden/arg25-Projects/pull/57)

## What it does

EVVM, the Ethereum Virtual Virtual Machine, is a protocol for running virtual blockchains inside smart contracts. Its state is public, like everything on-chain, and that closes the door to use cases that need discretion: treasuries, staking positions, voting. This project migrates the EVVM core contracts to encrypted state using Zama's FHEVM, so balances and amounts exist on-chain only as ciphertexts. The contracts compute over the ciphertexts directly, and decryption happens only for explicit reveals, through the FHEVM gateway.

## Architecture

Four Solidity contracts carry the encrypted state, importing `@fhevm/solidity` with the Zama network configuration.

- **EVVMCore**: balances, rewards, and metadata as `euint64`. Deployed to [Arbitrum Sepolia](https://sepolia.arbiscan.io/address/0xd2c09694f325B821060560A13d538b5B51befC79).
- **TreasuryVault**: deposits and withdrawals over encrypted amounts.
- **StakingManager**: staking with encrypted inputs, arriving as `externalEuint64` values with their proofs.
- **VotingFHE**: proposals with encrypted tallies as `euint32`. Votes accumulate with `FHE.add` and `FHE.select`, so no tally is visible while voting runs.

On the Stylus side, the project defines the `IEVVMStylus` interface and Rust bindings (`sol_interface!` definitions in `fhe-stylus`) for calling the Solidity FHE contracts from Stylus contracts while keeping ABI compatibility. The EVVM-CAFHE example demonstrates the interaction between the two layers, and the repo records a deployment of the example Stylus contract on Arbitrum Sepolia (`deployments/stylus-arbitrum-sepolia.txt`). Two research notes, [STYLUS_FHE_RESEARCH.md](https://github.com/sebastianlujan/arg25-Projects/blob/invisible-zkevvm/invisible-zkevvm/docs/STYLUS_FHE_RESEARCH.md) and [STYLUS_FHEVM_MIDDLEWARE.md](https://github.com/sebastianlujan/arg25-Projects/blob/invisible-zkevvm/invisible-zkevvm/docs/STYLUS_FHEVM_MIDDLEWARE.md), map which parts of the FHE workflow can move into WASM.

The design also includes an off-chain relayer, called zkFisher. In the intended architecture it watches Arbitrum blocks, filters the ones containing EVVM transactions, builds Merkle trees over their block hashes, and pushes periodic root snapshots to an Aztec contract, keeping a private history of EVVM epochs that Groth16 proofs would later make verifiable on Arbitrum. The repository carries an early proof of concept of this component; the Merkle pipeline and the Aztec integration are listed by the team as the next implementation steps.

## What you can take from it

The migration recipe is the most transferable part. Plain integers become `euint64`, branching logic becomes `FHE.select`, and user inputs arrive as external encrypted values with proofs. The [docs folder](https://github.com/sebastianlujan/arg25-Projects/tree/invisible-zkevvm/invisible-zkevvm/docs) reads as a step-by-step guide: FHE setup, treasury usage, encrypted staking inputs, and the implementation plan.

The testing strategy deserves attention on its own. Testing contracts whose state you cannot read is a real problem. The project answers it with `MockFHE.sol`, a Foundry suite covering payments, validators, admin functions and initialization, and a written [FHE testing guide](https://github.com/sebastianlujan/arg25-Projects/blob/invisible-zkevvm/invisible-zkevvm/contracts/test/FHE_TESTING_GUIDE.md).

For Stylus developers, the bridge pattern matters: the `IEVVMStylus` interface plus the CAFHE example show how a Rust contract talks to Solidity FHE contracts without giving up ABI compatibility.

## Limitations, stated plainly

FHE division is unavailable in the current tooling, and the team designed around it. The relayer is at proof-of-concept stage, so the private epoch history is a design today, with the Groth16 verification as future scope. The contracts came out of three residency weeks, without an audit, and reveals depend on the FHEVM gateway, a trust assumption worth understanding before reusing the pattern.

## Where it goes next

The team plans the remaining EVVMCore payment functions, encrypted era transitions, an SDK for interacting with the FHE contracts, completion of the relayer with its Aztec integration, and a security audit before any mainnet step.

---

Written by Invisible Garden, August 2026, closing the consolidation work of the residency. More materials in the [Stylus Reference Index](../STYLUS_REFERENCE_INDEX.md).
