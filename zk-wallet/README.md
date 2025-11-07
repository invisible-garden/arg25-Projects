# zkWallet — Privacy-Preserving Account-Abstracted Wallet on Arbitrum Stylus

## Team
- **Team / Individual Name:** Jonatan Chaverri, Shramee Srivastav, Gerson Loaiza
- **GitHub Handle:** [@jonatan-chaverri](https://github.com/jonatan-chaverri), [@Shramme](https://github.com/shramee) [@Gerson](https://github.com/Gerson2102)
- **Devfolio Handle:** @jonatanchaverri @0xGerson

---

## Project Description
zkWallet is a privacy-preserving ERC-20 wallet built on Arbitrum Stylus using Rust-based smart contracts and Noir zero-knowledge proofs.
Its goal is to enable confidential token balances and transactions while keeping gas costs low via WASM execution.

**Core idea:**  
Each user holds an encrypted balance stored on-chain as an ElGamal-style ciphertext.
The user generates a zero-knowledge proof (via Noir) showing a valid operation — e.g., updating their balance after a deposit — without revealing the amount.

Stylus executes these proofs cheaply compared to Solidity, enabling practical confidential transactions on Arbitrum.

**Why it matters:**  
Current blockchains expose all transfers and balances, making full financial histories publicly traceable. zkWallet aims to restore personal financial privacy without sacrificing on-chain verifiability.

Use cases include:

- Private donations
- Confidential salary/expense payments
- Privacy-centric DeFi UX
- User-controlled disclosure for audits

---

## Tech Stack
- **Arbitrum Stylus (Rust WASM contracts)** — on-chain encrypted balance management
- **Noir (UltraHonk backend)** — ZK proof generation for confidential operations
- **Custom ElGamal-style encryption over embedded curves** — encrypting balances
- **Next.js + TypeScript** — frontend for wallet connection and proof generation
- **Ethers.js** — contract interaction

---

## Objectives
By the end of ARG25 (Week 3), zkWallet aims to:

1. ✅ Deploy a working **Stylus Rust contract** that stores encrypted balances.  
2. ✅ Client-side proof generation using Noir WASM (deposit/update proofs).  
3. ✅ Contract methods accepting proofs for balance updates..  
4. ✅ A minimal frontend demo where users conenct their wallet, generate proof locally and update their confidential balance.  
5. ✅ Deliver a **demo wallet UI** showing private transfers and withdrawals.

---

## Weekly Progress

### Week 1 (ends Oct 31)
**Goals**
- Finalize protocol architecture (AA + Stylus + shielded pool).  
- Set up local Stylus environment and scaffold contracts.  
- Define commitment, nullifier & proof data structures.
- Start implementing `deposit()` and `withdraw()` skeletons in Rust (WASM).  
- Write README & submit initial PR for Invisible Garden.

**Progress Summary**
- ✅ Completed research on Arbitrum Stylus performance & Account Abstraction flow.  
- ✅ Designed high-level privacy architecture (wallet ↔ relayer ↔ pool ↔ auditor).  
- ✅ Outlined audit-compliant data model for encrypted note openings.  
- 🚧 Began coding Stylus contract boilerplate and integration tests.  
- 📎 Next step: integrate Bulletproof verifier in Rust and test fixed-denomination deposits.

---

### Week 2 (ends Nov 7)
**Goals**
- Implement commitment + nullifier logic inside Stylus contract.
- Integrate ERC-20 bridge and test local Stylus execution.
- Create a working wallet contract for manual deployment via CLI.
- Begin minimal frontend integration with contracts.

**Progress Summary**
- ✅ Built and tested two core Stylus contracts in Rust:
   - user_wallet: manages ownership and authorization for each user.
   - confidential_erc20: stores encrypted balances and implements deposit / withdraw methods with proof verification hooks.
- ✅ Both contracts compile to WASM and pass Stylus VM unit tests covering storage, ownership checks, and non-reentrancy logic.
- ✅ Noir circuits for commitments, nullifiers, and proof generation are ready and tested off-chain.
- ✅ A basic Next.js frontend was created to start connecting with the Stylus contracts and visualize wallet creation.
- 🚧 Currently exploring how to run Noir WASM proofs in the user’s browser to enable client-side generation before sending on-chain calls.
- ⚙️ At this stage, the demo can showcase wallet deployment and configuration, but deposit/withdraw flows are not yet integrated. Can also showcase Noir circuits.

---

### 🗓️ Week 3 (ends Nov 14)
**Goals**
- Finalize the confidential balance flow end-to-end (encrypt → prove → submit to contract).
- Complete integration of Noir WASM in the frontend for browser-based proof generation.
- Update the confidential_erc20 contract to accept proofs and update encrypted balances accordingly.
- Improve the minimal wallet UI
- Produce a working demo showing encrypted balance updates.
- Prepare final README update, demo link, and presentation for submission.

**Progress Summary**
- ✅ Fully integrated Noir WASM into the frontend, enabling browser-based proof generation using the UltraHonk backend.
- ✅ Implemented the complete confidential balance flow from the frontend
- ✅ Updated the confidential_erc20 contract to correctly parse Noir proofs and apply balance modifications.
- ✅ Resolved WASM serialization issues between Noir → JavaScript → contract ABI.
- ✅ Improved the frontend wallet UI to support connecting a user's wallet, entering amounts, generating proofs, and sending authenticated contract calls.
- ✅ Produced a live demo deployment showcasing the full interaction flow (connect → encrypt → prove → update encrypted balance).
- 🎉 Achieved all Week 3 targets and finalized the end-to-end confidential balance mechanism required for the ARG25 MVP.

---

## Final Wrap-Up (to fill after Week 3)
- **Main Repository Link:** https://github.com/Jonatan-Chaverri/zk-wallet
- **Demo / Deployment Link:** https://zk-wallet-kappa.vercel.app
- **Slides / Presentation:**

---

## 🧾 Learnings (to update end of program)
- Stylus Rust contract architecture & optimization
- Noir proof generation challenges in-browser
- UltraHonk proof size & serialization considerations
- Best practices for encrypted-state smart contracts
- Encryption/decryption using Grumpkin Curve.

---

## Next Steps (after ARG25)
- Deploy to Arbitrum mainnet after Stylus audits.  
- Create a full wallet on top of it, so we can handle user private keys easily and use
  same public keys to sign on chain transactions.

---

_This template is part of the [ARG25 Projects Repository](https://github.com/invisible-garden/arg25-projects)._  
_Update this file weekly by committing and pushing to your fork, keeping a single PR open through the 3 weeks._
