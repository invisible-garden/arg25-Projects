// Allow `cargo stylus export-abi` to generate a main function.
#![cfg_attr(not(any(test, feature = "export-abi")), no_main)]
#![cfg_attr(not(any(test, feature = "export-abi")), no_std)]

#[macro_use]
extern crate alloc;

// Module declarations
pub mod confidential_erc20;

// Re-export the main contract for convenience
pub use confidential_erc20::ConfidentialERC20;
pub use confidential_erc20::Ciphertext;
