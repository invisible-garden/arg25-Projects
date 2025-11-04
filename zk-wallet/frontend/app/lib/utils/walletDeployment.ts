import { Address, encodeFunctionData, parseAbi, createPublicClient, http, zeroAddress } from 'viem';
import { arbitrumSepolia } from 'viem/chains';
import { getDeploymentWallet, getDeploymentWalletAddress } from './deploymentWallet';
import { userWalletAbi } from '../contracts/userWallet';
import { encodeRegisterUserPk } from '../contracts/confidentialERC20';
import type { BabyJubKeyPair } from '../types';

// UserWallet Factory ABI (if you have a factory contract)
// Otherwise, we'll deploy directly
const userWalletFactoryAbi = parseAbi([
  'function deployWallet(address owner, address entry_point, address conf_erc20) returns (address)',
]);

/**
 * Deploy a new UserWallet contract
 */
export async function deployUserWallet(params: {
  owner: Address;
  entryPoint: Address;
  confidentialERC20: Address;
}): Promise<Address> {
  const { client } = getDeploymentWallet();
  const publicClient = createPublicClient({
    chain: arbitrumSepolia,
    transport: http(process.env.NEXT_PUBLIC_RPC_URL || 'https://sepolia-rollup.arbitrum.io/rpc'),
  });

  // Check if factory exists
  const factoryAddress = process.env.NEXT_PUBLIC_USER_WALLET_FACTORY as Address | undefined;

  if (factoryAddress && factoryAddress !== zeroAddress) {
    // Use factory to deploy
    const hash = await client.sendTransaction({
      to: factoryAddress,
      data: encodeFunctionData({
        abi: userWalletFactoryAbi,
        functionName: 'deployWallet',
        args: [params.owner, params.entryPoint, params.confidentialERC20],
      }),
    });

    const receipt = await publicClient.waitForTransactionReceipt({ hash });
    
    // Extract deployed address from logs (implementation depends on factory)
    // For now, return the contract address if it's in the receipt
    return receipt.contractAddress || zeroAddress;
  } else {
    // Direct deployment - you'll need the UserWallet bytecode
    // This is a placeholder - you'll need to provide the actual bytecode
    const bytecode = process.env.NEXT_PUBLIC_USER_WALLET_BYTECODE;
    
    if (!bytecode) {
      throw new Error('UserWallet bytecode not provided. Either set USER_WALLET_FACTORY or USER_WALLET_BYTECODE');
    }

    // Encode init function call
    const initData = encodeFunctionData({
      abi: userWalletAbi,
      functionName: 'init',
      args: [params.owner, params.entryPoint, params.confidentialERC20],
    });

    const hash = await client.sendTransaction({
      data: `${bytecode}${initData.slice(2)}` as `0x${string}`,
    });

    const receipt = await publicClient.waitForTransactionReceipt({ hash });
    
    if (!receipt.contractAddress) {
      throw new Error('Failed to deploy UserWallet contract');
    }

    return receipt.contractAddress;
  }
}

/**
 * Register user's public key in ConfidentialERC20
 */
export async function registerUserPublicKey(
  confidentialERC20Address: Address,
  userWalletAddress: Address,
  publicKey: BabyJubKeyPair['publicKey']
): Promise<string> {
  const { client } = getDeploymentWallet();
  const publicClient = createPublicClient({
    chain: arbitrumSepolia,
    transport: http(process.env.NEXT_PUBLIC_RPC_URL || 'https://sepolia-rollup.arbitrum.io/rpc'),
  });

  // Convert public key to bytes32 format
  // Assuming public key is stored as x coordinate (32 bytes)
  const pkBytes = Buffer.from(publicKey.x.replace('0x', ''), 'hex').slice(0, 32);
  const pkHex = `0x${pkBytes.toString('hex')}`;

  const hash = await client.sendTransaction({
    to: confidentialERC20Address,
    data: encodeRegisterUserPk(pkHex),
  });

  await publicClient.waitForTransactionReceipt({ hash });

  return hash;
}
