'use client';

import { useState } from 'react';
import { useWalletStore } from '../lib/store/walletStore';
import { generateBabyJubKeyPair } from '../lib/utils/crypto';
import { deployUserWallet, registerUserPublicKey } from '../lib/utils/walletDeployment';
import { getDeploymentWalletAddress } from '../lib/utils/deploymentWallet';
import type { Address } from 'viem';

export function useWallet() {
  const [isCreating, setIsCreating] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    address,
    publicKey,
    privateKey,
    setAddress,
    setKeyPair,
    clearWallet,
  } = useWalletStore();

  /**
   * Create a new wallet (deploy UserWallet contract)
   */
  const createWallet = async () => {
    setIsCreating(true);
    setError(null);

    try {
      // Generate BabyJub key pair for the user
      const keyPair = await generateBabyJubKeyPair();
      setKeyPair(keyPair);

      // Get contract addresses from env
      const entryPoint = process.env.NEXT_PUBLIC_ENTRY_POINT as Address | undefined;
      const confidentialERC20 = process.env.NEXT_PUBLIC_CONFIDENTIAL_ERC20 as Address | undefined;

      if (!entryPoint || !confidentialERC20) {
        throw new Error('Contract addresses not configured');
      }

      // Use the deployment wallet as the owner
      // In production, you might want to derive a unique owner from the user's key pair
      const ownerAddress = getDeploymentWalletAddress();

      // Deploy UserWallet contract
      const walletAddress = await deployUserWallet({
        owner: ownerAddress,
        entryPoint,
        confidentialERC20,
      });

      setAddress(walletAddress);

      // Register public key in ConfidentialERC20
      setIsRegistering(true);
      await registerUserPublicKey(
        confidentialERC20,
        walletAddress,
        keyPair.publicKey
      );
      setIsRegistering(false);

      return walletAddress;
    } catch (err: any) {
      setError(err.message || 'Failed to create wallet');
      console.error('Wallet creation error:', err);
      throw err;
    } finally {
      setIsCreating(false);
      setIsRegistering(false);
    }
  };

  /**
   * Load existing wallet from storage
   */
  const loadWallet = () => {
    // Wallet is loaded from Zustand store automatically
    return address;
  };

  /**
   * Clear wallet (logout)
   */
  const disconnect = () => {
    clearWallet();
    setError(null);
  };

  return {
    address,
    publicKey,
    privateKey,
    isConnected: !!address,
    isCreating,
    isRegistering,
    error,
    createWallet,
    loadWallet,
    disconnect,
  };
}