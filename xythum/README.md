# ARG25 Project Submission Template

##  Project Title
Xythum: Protocol-Agnostic Onchain Darkpool for Shielded DeFi with Composable Privacy and Auditable Compliance

## Team
- Team/Individual Name: Xythum Labs
- GitHub Handles: @jayendramadaram (lead), @yash25198
- Devfolio Handles: jayzzz, Yashwant_io

## Project Description

Xythum is a privacy-first darkpool protocol on Ethereum, cracking the **privacy trilemma**: full onchain shielding (hiding assets/values/senders/receivers), seamless composability with public DeFi (via atomic proxies and solvers), and auditable compliance (decentralized, sovereignty-preserving decryption) without mass surveillance or user compromise.

**The Problem**: Blockchains expose all tx data, enabling surveillance, MEV extraction, and regulatory friction stifling DeFi adoption for institutions/whales while eroding user privacy. Existing solutions (e.g., Tornado Cash) lack composability; Zcash-style pools don't integrate with DEXes/lending without leaks.

**Our Solution**: Users deposit public assets into a single shielded vault, minting **threshold-encrypted UTXOs** (unlinkable, programmable ownership proofs). Two types:
- **Notes**: For internal shielded balances (e.g., change from spends: `(assetID, value, secret, nullifier)` encrypted via `shk` or t-of-n quorum).
- **Memos**: For programmable transfers (e.g., atomic swaps via HTLC: `(owner=IVK_j, assetID, value, timelock, hashlock=H(preimage), memo_data)` private via ECDH shared secrets or public for DeFi callbacks).

Ownership via **Dark Accounts** (HD-like key hierarchy from `sk_root` mnemonic/EOA-derived): Spend branch (`sk_spend → secret_i/nullifier_i`), View branch (`sk_view → shk` for decryption, tweaked `ivk_j/esk_j` for forward-secure payments). Spends proven in **Noir ZK circuits** against a **LeanIMT** (append-only Merkle tree for commitments) + nullifier set (anti-double-spend), ensuring value conservation: ∑ inputs + Δ_public = ∑ outputs.

**DeFi Composability**: **Adaptors** as pluggable proxies stateless for quick swaps (ZK-prove funds, execute Uniswap, callback via public Memo) or factory-deployed per-user accounts (CREATE2, ephemeral keys) for stateful (e.g., Aave positions). **PoDS Solver Network** enables MEV-resistant private settlements: Users broadcast partial proofs (intents); staked solvers match via recursive ZK (single `settleMatch` tx nullifies both sides, appends Memos/Notes).

**Offchain Privacy**: Sphinx-style **mixnet relayers** (staked, multi-hop onion routing) mask IPs/gas (via semi-private Gas Notes). **Stateless wallets** sync via PIR-OPRF queries (blind IVKs for Memo discovery, fetch ciphertexts privately) or for v0 TEE-ORAM indexers (AMD SEV-SNP for trial decryptions).

**Compliance**: Weighted threshold encryption users decrypt unilaterally (`shk` weight=t); DAO-proposed illicit evidence (tainted tx/leafIndex) triggers t-of-n quorum partial decryptions (FROST-signed, chain via nullifiers). Private-by-default, auditable-by-exception.

**Why It Matters**: Unlocks "invisible DeFi" shielded trades, yield farms, MEV auctions for retail/institutions.

For ARG25, we're prototyping core mechanics to demo shielded Uniswap swaps with private sync/relay.

## Tech Stack

- **Smart Contracts**: Solidity 0.8.x (darkpool vault, adaptors); Hardhat (testing/deploy).
- **ZK Proofs**: Noir (Rust DSL for circuits: deposit/transfer/claim/adaptor); bb.
- **Cryptography**: Threshold encryption; BLS/FROST (quorums); ECDH/Poseidon hashes, Nym like Mixnets
- **Onchain - Data Structures**: LeanIMT (Merkle tree); Nullifier mapping.
- **Offchain**: Rust (PIR-OPRF; relayer mixnet); (Sphinx packets);
- **DeFi**: Uniswap V3 SDK (adaptor swaps); ERC20 multi-asset.
- **Wallets/Sync**: BIP-39 derivation; Docker (single-node PIR/relayer).
- **Tools**: Python (simulations); GitHub Actions (CI).

## Objectives

> Our goal for ARG25 is to build a functional end-to-end prototype demonstrating the core magic of Xythum: a private, composable DeFi transaction.
>
> *   **Core Darkpool Contract:** Deploy a vault supporting deposits, withdrawals, and private transfers, all validated by Noir ZK circuits.
> *   **Composable Uniswap Adaptor:** Demonstrate an atomic, shielded ETH→USDC swap. A user will prove ownership of shielded ETH and execute a trade on Uniswap, receiving the USDC back into their private balance all in one transaction.
> *   **Private Wallet Syncing:** Implement a single-node PIR service to allow a stateless wallet to discover and fetch its shielded notes without revealing its keys or query patterns to the server.
>
> **Deliverables:** A live demo on a localnet, a well-tested public GitHub repository, and a presentation detailing the protocol's privacy guarantees.
>
> **Stretch Goals (If time permits):**
> *   Prototype a 3-hop relayer mixnet for gas-sponsored, IP-anonymous transactions.
> *   Develop a proof-of-concept for the Solver Network, matching two private trade intents.


## Weekly Progress

### Week 1 (ends Oct 31)
**Goals:**


**Progress Summary:**  

### Week 2 (ends Nov 7)
**Goals:**  
- Implement transfer/claim circuits (Memos, ECDH in ZK).
- Uniswap adaptor PoC (requestExecute → swap → public Memo).

**Progress Summary:**  
 

### 🗓️ Week 3 (ends Nov 14)
**Goals:**  
- PIR node + relayer integration (stateless sync demo).

**Progress Summary:**  



## Final Wrap-Up

- **Main Repository Link:** https://github.com/Xythum-Labs/darkpool-gateway-v2  
- **Demo / Deployment Link (if any):** TBD 
- **Slides / Presentation (if any):** 

## 🧾 Learnings

## Next Steps