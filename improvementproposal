# Project Title
**Multi-point KZG Proof Verification for the EVM**

## Team
**Team/Individual Name:**  
protocolwhisper  

**GitHub Handle:**  
[@protocolwhisper](https://github.com/protocolwhisper)  

**Devfolio Handle:**  
protocolwhisper  

## Project Description
In Ethereum, blob data is verified using KZG commitments through the `kzg_point_evaluation` precompile, which runs a pairing check to confirm the proof’s validity.  
The catch is that each call costs around **50k gas**, so doing multiple evaluations adds up quickly.  

With **multiproofs**, we could verify several points in one go with a single pairing operation — improving performance and reducing costs.  
This project aims to make that possible by implementing multi-point KZG proof verification directly within the EVM execution layer.

## Tech Stack
- Rust  
- REVM  
- Solidity  
- Ethereum Precompiles  

## Objectives
- Implement a new precompile in **REVM** for multi-point KZG verification using the **BLS12-381** curve.  
- Develop and deploy a **smart contract** for on-chain verification, then **benchmark** its gas usage to measure savings compared to multiple single-point evaluations.

## References
- **KZG:** [https://dankradfeist.de/ethereum/2020/06/16/kate-polynomial-commitments.html](https://dankradfeist.de/ethereum/2020/06/16/kate-polynomial-commitments.html)  
- **REVM:** [https://github.com/bluealloy/revm/blob/main/crates/precompile/src/kzg_point_evaluation.rs](https://github.com/bluealloy/revm/blob/main/crates/precompile/src/kzg_point_evaluation.rs)  
- **EIP-4844:** [https://eips.ethereum.org/EIPS/eip-4844#point-evaluation-precompile](https://eips.ethereum.org/EIPS/eip-4844#point-evaluation-precompile)
