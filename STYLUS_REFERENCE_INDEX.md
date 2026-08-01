# Stylus Reference Index

An index of the open materials produced during the Invisible Garden Arbitrum Stylus Tooling Residency, Buenos Aires, 27 October to 16 November 2025. The Stylus track of the residency was funded by a grant from the Arbitrum DAO, through the Developer Tooling on Arbitrum One and Stylus domain of the D.A.O. grant program ([final report](https://forum.arbitrum.foundation/t/invisible-garden-arbitrum-stylus-tooling-residency-final-grant-report-detailed-milestones/30374)).

The goal of this page is simple. If you are building on Stylus, you should be able to find here working code and recorded lessons you can reuse today.

## Lectures

Six public sessions by lead mentor [Alok Kumar](https://github.com/surfer05). Full playlist: [Arbitrum Stylus Residency, final cuts](https://www.youtube.com/playlist?list=PLDQrbdlvR_eEKv42YTC1DNzgdbv-x_NOs).

| # | Date | Lecture | Recording | Materials |
| --- | --- | --- | --- | --- |
| 1 | 28 Oct 2025 | Intro to Stylus | [video](https://www.youtube.com/watch?v=NlSwDUHkxqM) | [Arbitrum Nitro deck](https://gamma.app/docs/Arbitrum-Nitro-A-Second-Generation-Optimistic-Rollup-qgtgd1nzqxy9h01?mode=doc), [Stylus quickstart](https://docs.arbitrum.io/stylus/quickstart) |
| 2 | 29 Oct 2025 | Working with Stylus CLI | [video](https://www.youtube.com/watch?v=t4hkhyUfRG4) | [slides](https://docs.google.com/presentation/d/1bCq51jb8pi4764mJADhiDIZiygEAkPMtJTr0lx4ER6o/edit?usp=sharing), [Hello World example](https://stylus-by-example.org/basic_examples/hello_world) |
| 3 | 30 Oct 2025 | Stylus Data Types | [video](https://www.youtube.com/watch?v=HQRF1137iCo) | [slides](https://docs.google.com/presentation/d/1LVkeeT9ozdibt4MjdXl8yIyZGTa3RlkpbmgvBBnAy34/edit?usp=sharing), [functions](https://docs.arbitrum.io/stylus-by-example/basic_examples/function), [inheritance](https://docs.arbitrum.io/stylus-by-example/basic_examples/inheritance) |
| 4 | 03 Nov 2025 | Uniswap fork in Stylus | [video](https://www.youtube.com/watch?v=wG402NwdjI8) | [slides](https://docs.google.com/presentation/d/1aI40WFQf95oNvTfJsZQ_cHXxPv1wDNjNU9P7BX4eBs0/edit?usp=sharing), [OpenZeppelin curve template](https://github.com/OpenZeppelin/uniswap-stylus-curve-template) |
| 5 | 06 Nov 2025 | Stylus Speedrun 1 | [video](https://www.youtube.com/watch?v=uO4bidk7sRM) | [vending machine challenge](https://www.speedrunstylus.com/challenge/vending-machine) |
| 6 | 07 Nov 2025 | Stylus Speedrun 2 | [video](https://www.youtube.com/watch?v=NstxDEWnP9E) | [simple counter challenge](https://www.speedrunstylus.com/challenge/simple-counter-example) |

The full teaching plan is public: [Stylus Training, Session Plan, Schedule and Full Curriculum](https://docs.google.com/document/d/1U8zM81WwI-DEX1l6Imka175Xl2YKiOSjf3jnDtTht8A/edit).

## Technical write-ups

Architecture case studies of the two top prize winners, written as part of the residency's consolidation work:

- [Heirloom Inheritance Protocol](writeups/heirloom-inheritance-protocol.md), client-side encryption with an on-chain lineage.
- [Confidential EVVM](writeups/confidential-evvm.md), encrypted state with Zama FHEVM and Stylus interfaces.

## Reusable code from student projects

Six projects qualified under Stylus-focused criteria during the residency. Each entry links the submission record and the code, and says what you can take from it. Descriptions were checked against the repositories on 1 August 2026.

### ZKPJWT

Zero-knowledge authentication over JWT semantics. A Circom membership circuit, a verifier contract written in Rust on Stylus, and a TypeScript library. The verifier is deployed and source-verified on [Arbitrum Sepolia](https://sepolia.arbiscan.io/address/0xf935f364f797af2336ffdb3ee06431e1616b7c6c#code).

[Submission PR #45](https://github.com/invisible-garden/arg25-Projects/pull/45) · [Code](https://github.com/DevCristobalvc/zkp-jwt)

### Torresm

Confidential token vesting across two chains. A Rust contract on Stylus verifies Groth16 proofs of the vesting parameters, Zama FHE computes the encrypted vesting math on Ethereum through OpenZeppelin's confidential vesting library, and Chainlink CCIP connects the two sides.

[Submission PR #6](https://github.com/invisible-garden/arg25-Projects/pull/6) · [Code](https://github.com/thiagorochatr/torresm-fhe-vesting) · [Demo video](https://youtu.be/Mf-Bw1QYPyA)

### Lancer Private Voting System

Dispute resolution for Web3 marketplaces, with commit-reveal private voting by on-chain judges and incentives based on game theory. The repo carries marketplace and protocol modules written in Rust for Stylus, next to the Solidity side.

[Submission PR #22](https://github.com/invisible-garden/arg25-Projects/pull/22) · [Code](https://github.com/0xDarioSanchez/IG25-Lancer)

### Heirloom Inheritance Protocol

Digital inheritance flow. Files are encrypted in the browser with AES-256-GCM, the key derives from the successor's address, IPFS stores only encrypted blobs, and a Solidity contract on Arbitrum Sepolia keeps the registry. A good reference for client-side encryption over on-chain coordination.

[Submission PR #40](https://github.com/invisible-garden/arg25-Projects/pull/40) · [Code](https://github.com/Heirloom-Inheritance-Protocol/heirloom-inheritance-protocol) · [Live demo](https://heritage-inheritance-protocol.vercel.app) · [Write-up](writeups/heirloom-inheritance-protocol.md)

### Confidential EVVM (zkEVVM)

Confidential execution experiments with encrypted balances and operations over Zama's FHE tooling, plus research notes on a Stylus and FHE middleware path, with a litepaper.

[Submission PR #57](https://github.com/invisible-garden/arg25-Projects/pull/57) · [Code](https://github.com/sebastianlujan/arg25-Projects/tree/invisible-zkevvm/invisible-zkevvm) · [Write-up](writeups/confidential-evvm.md)

### ZK Wallet

Confidential wallet on Arbitrum with Noir circuits for deposit, transfer and withdraw, and on-chain verification.

[Submission PR #34](https://github.com/invisible-garden/arg25-Projects/pull/34) · [Code](https://github.com/Jonatan-Chaverri/zk-wallet)

### Also from the cohort

Private ZK Quadratic Voting with Arbitrum Stylus and Noir, quadratic voting with Noir proofs. [Submission PR #23](https://github.com/invisible-garden/arg25-Projects/pull/23)

## Patterns worth copying

Three patterns repeated across the cohort. They are the most transferable outcome of the residency.

- **Proof verification in Rust on Stylus.** ZKPJWT and Torresm ship working verifiers for Circom and Groth16 pipelines, using Rust cryptography libraries, with Stylus as a low-cost verification layer that keeps EVM interoperability.
- **Hybrid compute.** Heavy logic runs client-side or in circuits, and the contract verifies and coordinates state. Heirloom, ZK Wallet and ZKPJWT all follow this shape.
- **Encrypted state.** zkEVVM and Torresm build on Zama's FHE tooling for encrypted balances and encrypted vesting math.

## Where to start

If you are new to Stylus, this is the order we used with the cohort:

1. [Stylus quickstart](https://docs.arbitrum.io/stylus/quickstart), deploy your first Rust contract.
2. [Stylus by Example](https://stylus-by-example.org/), small runnable examples.
3. [Speedrun Stylus challenges](https://www.speedrunstylus.com/), guided exercises.
4. Lectures 1 to 4 above, then pick a student repo close to your use case.

## Maintenance

Invisible Garden maintains this index. The student projects keep evolving in their own repositories, so corrections and additions are welcome through issues and pull requests in this repository. The full submission history of the cohort lives in this repository's pull requests.
