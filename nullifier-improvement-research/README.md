##  Nullifier Improvement Research
_A short, descriptive name of your project._

## Team
- Individual Name: Jordan Stojanovski
- GitHub Handles: jordan-public
- Devfolio Handles: jordanst (on Invisible Garden server)

## Project Description

Most ZK projects use **Nullifiers** to mark that some private data was used up, yet unlink the data from its usage.
It is almost a standard to use Sparse Merkle Trees (SMT) for storage of Nullifiers in Blockchain ZK projects.

If the SMT is stored on-chain, all operations on the Nullifier set face Data Availability and Retrieval issue, as parts of the SMT is created in various times in
the history of its existence. It would be nice, even at the cost of computation to
devise a better Nullifier set implementation, which would reduce the Retrieval load.

I am doing research and hopefully an implementation of a improved ways to store the Nullifier set, as well as update and retrieve Nullifiers.

## Tech Stack

In the first stage, just learning and research of Cryptographic Accumulators.

In the second stage (week 2, 3):
- SageMath / Python for experimentation.
- Bellman Library / Rust for off-chain or in-node implementation.
- Solidity for on-chain implementation.

## Objectives

Objective 1: to research and hopefully create a more efficient Nullifier set for
on-chain and off-chain usage.

Objective 2: prove Completeness and Soundness of the algorithm(s).

Objective 3: to provide implementation of the above, mainly on-chain, but time permitting also off-chain.

Objective 4: document and publish results for open-source usage, as well as for
criticism and improvement.

In case of failure: describe the issues, and possibly prove the results.

## Weekly Progress

### Week 1 (ends Oct 31)

Understand Pairing Based Cryptographic Accumulators and KZG-based ones. Research the potential issues.

**Progress Summary:**  

Researched and understood the following (tho early to write unrefined math):

KZG-based:
So far I have understood that Nullifiers can be roots of a polynomial that can be committed on-chain. Membership proof is relatively simple:
- A standard ZK proof/circuit can be used. This is somewhat wasteful, as each retrieval
requires a recreation of the proof.
- There may be a way of incremental way to update the polynomial when adding an element. I am still stuck in some math details.

Pairing-based (naked - no polynomial):
Membership is extremely simple:
- Accumulator $A$ can be initialized from a secret $a$: $A = aG$.
- Adding an element $x$ would simply be multiplication of the current accumulator: $A' = xA$.
- Testing for membership using a pairing function would be: $e(A, xG) = e(A', G)$. This can be expanded to demonstrate membership in the future, however, the problem is that we have to store A at the time the element was added. This is still better than storing a
merkle path. 

Present research points:
- Expand the Pairing-based accumulator to non-membership proofs.
- Trim the storage for a subset of Nullifiers to avoid storing the Accumulator value before each element's addition. 

### Week 2 (ends Nov 7)
**Goals:**  

To learn about the current state of the art in Cryptographic Accumulators, and to produce a small summary of potential implementations and improvements.
 
**Progress Summary:**  

Learned and described the following:
- Sparse Merkle Trees (SMT) are the de-facto standard for Nullifier sets in ZK projects. They are simple, but have high Data Availability and Retrieval costs.
- KZG-based Polynomial Commitments can be used to create Nullifier sets with smaller on-chain storage, but have high computation costs for membership proofs.
- Pairing-based Cryptographic Accumulators offer efficient membership proofs, but require storing accumulator states for each addition.
- RSA-based Accumulators provide a balance between storage and computation but are less common in ZK applications. There are potential optimizations to reduce storage requirements and reduced on-chain verification costs.

### 🗓️ Week 3 (ends Nov 14)
**Goals:**  

**Progress Summary:**  



## Final Wrap-Up
_After Week 3, summarize your final state: deliverables, repo links, and outcomes._

- **Main Repository Link:**  
https://github.com/jordan-public/cryptographic-accumulators-nullifiers

- **Demo / Deployment Link (if any):**  

- **Slides / Presentation (if any):**


## 🧾 Learnings
_What did you learn or improve during ARG25?_



## Next Steps
_If you plan to continue development beyond ARG25, what’s next?_



_This template is part of the [ARG25 Projects Repository](https://github.com/invisible-garden/arg25-projects)._  
_Update this file weekly by committing and pushing to your fork, then raising a PR at the end of each week._
