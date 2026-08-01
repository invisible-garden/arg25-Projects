# Heirloom Inheritance Protocol, a technical write-up

Heirloom took the first prize of the Arbitrum Stylus Tooling Residency bounty, Invisible Garden, Buenos Aires, October to November 2025. The project was built by Keita Kuroiwa ([cruujon](https://github.com/cruujon)) and Dario Macs ([DaroMacs](https://github.com/DaroMacs)).

**Links:** [Code](https://github.com/Heirloom-Inheritance-Protocol/heirloom-inheritance-protocol) · [Live demo](https://heritage-inheritance-protocol.vercel.app) · [Submission PR #40](https://github.com/invisible-garden/arg25-Projects/pull/40) · [Deck](https://docs.google.com/presentation/d/1HbvQ5WrT1ixoNJFvNQ_snX9PHyXFh6y4JEpv3stpHbs/edit?usp=sharing)

## What it does

Heirloom passes private documents from one wallet to another and records the succession on-chain. The owner encrypts a file in the browser, stores the encrypted blob on IPFS, and registers the inheritance in a contract on Arbitrum Sepolia. The designated successor connects later, fetches the blob, and decrypts it locally. The chain keeps a permanent record of who passed what to whom, and the document travels and rests as ciphertext.

The motivating use case is cultural preservation. Secret recipes, craft techniques, oral traditions. This kind of knowledge dies quietly, because the act of transmission is invisible to institutions and to future generations. An on-chain lineage makes the transmission visible and fundable, with the document kept out of public view.

One note on the stack. The team built the MVP contract in Solidity during this Stylus-track residency, and the pipeline is chain-agnostic. For Rust-on-Stylus contracts from the same cohort, see ZKPJWT and Torresm in the [Stylus Reference Index](../STYLUS_REFERENCE_INDEX.md).

## Architecture

Three components, with a clean separation of duties.

- **Front end** (Next.js, wallet auth through Privy). All cryptography runs in the browser through the Web Crypto API, and file uploads pass through an API route carrying ciphertext only.
- **Contract** (Solidity, Arbitrum Sepolia). Stores the successor address, the IPFS CID, file metadata, and status flags. On claim, it checks `msg.sender` against the registered successor. The front end pins it at `0xe2916d40d548C9Bd8a5aae2102ac487C14536B9D`; the Solidity source is not yet published in the org, so the ABI in the front end is the public interface today.
- **Storage** (IPFS). Holds encrypted blobs only.

The shipped encryption goes one step further than a single shared key. A random 256-bit file key encrypts the document with AES-256-GCM. That file key is then wrapped twice, once for the owner and once for the successor, with wrapping keys derived from each address through PBKDF2 (100,000 iterations, SHA-256). The blob carries the IVs, both wrapped keys, and the ciphertext, so each party can unwrap its copy of the file key and decrypt on its own.

The owner flow: encrypt and wrap in the browser, upload the blob to IPFS, then call `createInheritance(successor, ipfsHash, tag, fileName, fileSize)`. The successor flow: connect the registered wallet, let the contract verify the caller and the claim status, fetch the blob, unwrap, decrypt, and optionally call `claimInheritance(id)` to mark the succession as received.

## What you can take from it

The pipeline shape is the reusable part. Encrypt client-side, store the ciphertext off-chain, register only a content hash and metadata on-chain. The blob is self-contained, IVs and wrapped keys travel with the ciphertext, so any client that can derive a wrapping key can decrypt with nothing else.

The second reusable idea is lineage as data. Every succession is a parent and child edge, so the dashboard renders inheritance chains as a graph. The same records can serve as evidence for public-goods funding, or as gating criteria, for example a benefit open only to contributors of a given chain.

## Limitations, stated plainly

The wrapping keys derive from Ethereum addresses, and addresses are public. Anyone who reads the contract can derive the successor's wrapping key, unwrap the file key, and decrypt the blob. What the current scheme demonstrates is the pipeline and the user flow. Real confidentiality needs keys bound to private material, and the team identified this themselves, listing a move to ECDH key agreement as their next step. There is no key rotation yet, and a compromised successor wallet decrypts everything addressed to it. The code is a residency MVP and has not been audited.

## Where it goes next

The team plans mainnet deployment across several L2s, the ECDH upgrade, and integration with attestation infrastructure so other protocols can reuse inheritance lineage permissionlessly.

---

Written by Invisible Garden, August 2026, as part of the residency's consolidation work. More materials in the [Stylus Reference Index](../STYLUS_REFERENCE_INDEX.md).
