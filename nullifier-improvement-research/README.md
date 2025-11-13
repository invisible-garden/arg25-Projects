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
To understand the mathematical background in more detail. Finally to produce a guide for others
for learning and implementation of Cryptographic Accumulators for Nullifier sets.

**Progress Summary:**  
I have pivoted from implementation to research and documentation, as the time constraints
make it difficult to implement a full solution. In addition, I am realizing that simple
Solidity implementations may not be sufficient for real-world usage, as gas costs
may be prohibitive. Instead, this may serve as a basis for implementation of EVM precompiles
that would facilitate the implementation. I also provided more accurate explanations in my
write-up.

## Final Wrap-Up
The write-up can be found at:
https://github.com/jordan-public/cryptographic-accumulators-nullifiers/blob/main/README.md

- **Main Repository Link:**  
https://github.com/jordan-public/cryptographic-accumulators-nullifiers

- **Demo / Deployment Link (if any):**  

- **Slides / Presentation (if any):**


## 🧾 Learnings
ARG25 has been an extensive learning experience. I have learned a lot about Cryptographic Accumulators, their implementations, and their potential applications in ZK projects. In addition, the classes and workshops have provided valuable insights into ZK, Cryptography,
AI, Blockchain Consensus and other technologies and best practices, outside of the topics of my project. Finally, discussing the projects of my peers has been very insightful and inspiring,
leading to better understanding of several topics.

## Next Steps
ARG25 has opened a lot of new exploration directions for me. It has expanded my reading list
and brought to my attention many holes in my knowledge. Even before continuing research, I have
to dig deeper into Algebraic Geometry, Elliptic Curves, Number Theory and Cryptography. It has
been a humbling, but also an inspiring experience.

_This template is part of the [ARG25 Projects Repository](https://github.com/invisible-garden/arg25-projects)._  
_Update this file weekly by committing and pushing to your fork, then raising a PR at the end of each week._
