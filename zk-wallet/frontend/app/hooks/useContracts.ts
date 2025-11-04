'use client';

import { useMemo } from 'react';
import { Address, createPublicClient, http } from 'viem';
import { arbitrumSepolia } from 'viem/chains';
import { createClient as createUserWalletClient } from '../lib/contracts/userWallet';
import { createConfidentialERC20Client, getEncryptedBalance } from '../lib/contracts/confidentialERC20';
import { useWallet } from './useWallet';

export function useContracts() {
  const { address } = useWallet();

  const contracts = useMemo(() => {
    // Use the user's deployed wallet address (from store)
    // or fallback to a configured address
    const userWalletAddress = address as Address | undefined;
    const confidentialERC20Address = process.env.NEXT_PUBLIC_CONFIDENTIAL_ERC20 as Address | undefined;

    if (!confidentialERC20Address) {
      console.warn('ConfidentialERC20 address not configured');
    }

    return {
      userWallet: userWalletAddress, // User's deployed wallet
      confidentialERC20: confidentialERC20Address,
    };
  }, [address]);

  const publicClient = useMemo(() => {
    const rpcUrl = process.env.NEXT_PUBLIC_RPC_URL || 'https://sepolia-rollup.arbitrum.io/rpc';
    return createPublicClient({
      chain: arbitrumSepolia,
      transport: http(rpcUrl),
    });
  }, []);

  const fetchEncryptedBalance = async (token: Address) => {
    if (!address || !contracts.confidentialERC20) {
      throw new Error('Wallet not created or contract not configured');
    }

    return getEncryptedBalance(contracts.confidentialERC20, token, address);
  };

  return {
    ...contracts,
    publicClient,
    fetchEncryptedBalance,
    isConfigured: !!contracts.userWallet && !!contracts.confidentialERC20,
  };
}
