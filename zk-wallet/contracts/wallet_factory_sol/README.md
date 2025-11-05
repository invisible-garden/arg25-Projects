# WalletFactory

A Hardhat project for deploying Stylus-based `UserWallet` contracts deterministically using `CREATE2` and EIP-1167 minimal proxies.

## Overview

The `WalletFactory` contract enables deterministic deployment of `UserWallet` contracts (Stylus-based smart contracts) using the `CREATE2` opcode. Each wallet is deployed as a minimal proxy (EIP-1167) that delegates all calls to a shared implementation contract.

## Features

- **Deterministic Deployment**: Use `CREATE2` to deploy wallets at predictable addresses
- **Minimal Proxy Pattern**: Efficient gas usage with EIP-1167 proxy pattern
- **Event Emission**: `WalletDeployed` events for tracking deployments
- **Address Prediction**: Predict wallet addresses before deployment

## Project Structure

```
wallet_factory/
├── contracts/
│   └── WalletFactory.sol      # Main factory contract
├── scripts/
│   └── deploy_wallet_factory.js   # Deployment script
├── test/
│   └── wallet_factory.js      # Test suite
├── hardhat.config.js           # Hardhat configuration
├── package.json                # Dependencies
├── .env.example                # Environment variables template
└── README.md                   # This file
```

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Hardhat
- Access to an Arbitrum network (Sepolia or Mainnet)

## Installation

1. Install dependencies:

```bash
npm install
```

2. Copy the environment variables template:

```bash
cp .env.example .env
```

3. Fill in your `.env` file with the required values:

```bash
PRIVATE_KEY="your_private_key_here"
RPC_URL="https://sepolia-rollup.arbitrum.io/rpc"
IMPLEMENTATION_ADDRESS="0x..."  # Address of deployed Stylus UserWallet
ENTRY_POINT_ADDRESS="0x..."      # ERC-4337 EntryPoint address
CONF_ERC20_ADDRESS="0x..."       # ConfidentialERC20 contract address
```

## Contract Details

### WalletFactory.sol

The factory contract provides the following functionality:

#### Constructor Parameters

- `implementation`: Address of the Stylus `UserWallet` implementation contract
- `entryPoint`: Address of the ERC-4337 EntryPoint contract
- `confErc20`: Address of the ConfidentialERC20 contract

#### Functions

- `deployWallet(bytes32 salt, address owner)`: Deploys a new wallet deterministically
  - `salt`: Unique salt for CREATE2 deployment
  - `owner`: Address that will own the wallet
  - Returns: Address of the deployed wallet
  - Emits: `WalletDeployed(wallet, owner, salt)`

- `predictWalletAddress(bytes32 salt)`: Predicts the wallet address before deployment
  - `salt`: Same salt that will be used for deployment
  - Returns: Predicted wallet address

#### Events

- `WalletDeployed(address indexed wallet, address indexed owner, bytes32 indexed salt)`: Emitted when a wallet is successfully deployed

## Usage

### Compile Contracts

```bash
npm run compile
```

### Run Tests

```bash
npm run test
```

### Deploy to Local Network

```bash
npx hardhat node
npm run deploy
```

### Deploy to Arbitrum Sepolia

```bash
npm run deploy:arbitrum
```

Or manually:

```bash
npx hardhat run scripts/deploy_wallet_factory.js --network arbitrum
```

## Deployment Script

The deployment script (`scripts/deploy_wallet_factory.js`) will:

1. Load configuration from `.env`
2. Deploy the `WalletFactory` contract
3. Verify the deployment by checking stored values
4. Output the deployed contract address

## Testing

The test suite covers:

- ✅ Contract deployment and initialization
- ✅ Zero address validation
- ✅ Wallet address prediction
- ✅ Deterministic wallet deployment
- ✅ Event emission
- ✅ Duplicate deployment prevention
- ✅ Multiple wallet deployment scenarios

Run tests with:

```bash
npm test
```

## How CREATE2 Works

The factory uses CREATE2 to deploy wallets at deterministic addresses:

```
address = keccak256(0xff ++ factory_address ++ salt ++ keccak256(bytecode))[12:]
```

Where:
- `factory_address`: Address of the WalletFactory contract
- `salt`: User-provided unique salt
- `bytecode`: EIP-1167 minimal proxy bytecode pointing to the implementation

## Integration with Stylus Contracts

The factory expects the Stylus `UserWallet` implementation to have an `init` function with the following signature:

```solidity
function init(address owner, address entryPoint, address confErc20) external;
```

This function is called automatically after each proxy deployment to initialize the wallet.

## Security Considerations

1. **Salt Uniqueness**: Ensure each salt is unique to prevent deployment collisions
2. **Implementation Address**: Verify the implementation address is correct before deployment
3. **Initialization**: The `init` function should only be callable once per wallet
4. **Proxy Pattern**: The minimal proxy pattern is secure but verify the implementation contract

## Gas Optimization

The factory uses the EIP-1167 minimal proxy pattern, which:
- Reduces deployment gas costs significantly
- Shares a single implementation contract
- Maintains full functionality through delegation

## Troubleshooting

### "wallet already deployed" Error

This means a wallet with the same salt has already been deployed. Use a different salt.

### "deployment failed" Error

Check that:
- The implementation contract address is correct
- The implementation contract exists on the network
- You have sufficient gas

### Address Mismatch

If the predicted address doesn't match the deployed address:
- Verify the salt is identical
- Ensure the factory address hasn't changed
- Check that the implementation address matches

## License

MIT

## Support

For issues or questions, please refer to the main project documentation or open an issue in the repository.

