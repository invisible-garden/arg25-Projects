import express from 'express';
import { deployUserWallet, registerUserPublicKey, registerUserInWallet } from '../services/walletService';
import { DeployWalletRequest, RegisterPublicKeyRequest } from '../types';

const router = express.Router();

/**
 * POST /api/wallet/deploy
 * Deploy a new UserWallet contract
 */
router.post('/deploy', async (req, res, next) => {
  try {
    const params: DeployWalletRequest = req.body;

    // Validate required fields
    if (!params.owner || !params.confidentialERC20) {
      return res.status(400).json({
        error: 'Missing required fields: owner, confidentialERC20',
      });
    }

    const walletAddress = await deployUserWallet(params);

    // Register user in the deployed wallet (generate key pair and initialize)
    const registrationResult = await registerUserInWallet({
      userWalletAddress: walletAddress,
    });

    res.json({
      success: true,
      walletAddress,
      userPrivateKey: registrationResult.userPrivateKey,
      userPublicKey: registrationResult.userPublicKey,
      ownerAddress: registrationResult.ownerAddress,
      initTxHash: registrationResult.txHash,
    });
  } catch (error: any) {
    next(error);
  }
});

/**
 * POST /api/wallet/register-pk
 * Register user's public key in ConfidentialERC20
 */
router.post('/register-pk', async (req, res, next) => {
  try {
    const params: RegisterPublicKeyRequest = req.body;

    // Validate required fields
    if (!params.confidentialERC20 || !params.userWalletAddress || !params.publicKey) {
      return res.status(400).json({
        error: 'Missing required fields: confidentialERC20, userWalletAddress, publicKey',
      });
    }

    const txHash = await registerUserPublicKey(params);

    res.json({
      success: true,
      txHash,
    });
  } catch (error: any) {
    next(error);
  }
});

export default router;

