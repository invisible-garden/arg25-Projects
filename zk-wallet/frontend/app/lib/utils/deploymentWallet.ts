import { createWalletClient, http } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { arbitrumSepolia } from 'viem/chains';
import type { Address, PrivateKeyAccount } from 'viem';

/**
 * Get the default wallet for deployments
 * This wallet is used to deploy UserWallet contracts
 */
export function getDeploymentWallet(): {
  account: PrivateKeyAccount;
  address: Address;
  client: ReturnType<typeof createWalletClient>;
} {
  const privateKey = process.env.NEXT_PUBLIC_DEFAULT_WALLET_PRIVATE_KEY;
  
  if (!privateKey) {
    throw new Error('DEFAULT_WALLET_PRIVATE_KEY not configured in environment variables');
  }

  const account = privateKeyToAccount(privateKey as `0x${string}`);
  
  const client = createWalletClient({
    account,
    chain: arbitrumSepolia,
    transport: http(process.env.NEXT_PUBLIC_RPC_URL || 'https://sepolia-rollup.arbitrum.io/rpc'),
  });

  return {
    account,
    address: account.address,
    client,
  };
}

/**
 * Get the default wallet address
 */
export function getDeploymentWalletAddress(): Address {
  const address = process.env.NEXT_PUBLIC_DEFAULT_WALLET_ADDRESS;
  
  if (!address) {
    throw new Error('DEFAULT_WALLET_ADDRESS not configured in environment variables');
  }

  return address as Address;
}

/**
 * Get the default wallet public key (BabyJub)
 */
export function getDeploymentWalletPublicKey(): { x: string; y: string } {
  const pk = process.env.NEXT_PUBLIC_DEFAULT_WALLET_PUBLIC_KEY;
  
  if (!pk) {
    throw new Error('DEFAULT_WALLET_PUBLIC_KEY not configured in environment variables');
  }

  try {
    return JSON.parse(pk);
  } catch {
    // If not JSON, assume it's just the x coordinate
    return { x: pk, y: pk };
  }
}
