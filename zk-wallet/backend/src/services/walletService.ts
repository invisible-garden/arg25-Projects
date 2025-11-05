import {
  Address,
  createWalletClient,
  createPublicClient,
  http,
  encodeFunctionData,
  parseAbi,
  zeroAddress,
  decodeEventLog,
} from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { DeployWalletRequest, RegisterPublicKeyRequest } from '../types';
import { getArbitrumChain } from '../utils/chain';
import { keccak256, toBytes } from 'viem/utils';
import { getUserWalletBytecode } from '../utils/format';

// --- ABIs ---
const walletFactoryAbi = parseAbi([
  'function deploy_wallet(bytes32 salt, address owner, bytes memory code, address conf_erc20) returns (address)',
  'event WalletDeployed(address indexed wallet, address indexed owner, bytes32 salt)',
]);

const userWalletAbi = parseAbi([
  'function init(address owner, address confErc20)',
]);

const confidentialERC20Abi = parseAbi([
  'function register_user_pk(bytes pk)',
]);

// --- Internal helpers ---
function getDeploymentWallet() {
  const privateKey = process.env.DEFAULT_WALLET_PRIVATE_KEY;
  if (!privateKey) throw new Error('DEFAULT_WALLET_PRIVATE_KEY not configured');

  const account = privateKeyToAccount(privateKey as `0x${string}`);
  const chain = getArbitrumChain();
  const rpcUrl = process.env.RPC_URL || 'https://sepolia-rollup.arbitrum.io/rpc';

  const walletClient = createWalletClient({
    account,
    chain,
    transport: http(rpcUrl),
  });

  const publicClient = createPublicClient({
    chain,
    transport: http(rpcUrl),
  });

  return { walletClient, publicClient, account };
}

// --- Main factory interaction ---
export async function deployUserWallet(params: DeployWalletRequest): Promise<Address> {
  const { walletClient, publicClient } = getDeploymentWallet();
  const factoryAddress = process.env.USER_WALLET_FACTORY as Address;

  if (!factoryAddress || factoryAddress === zeroAddress) {
    throw new Error('USER_WALLET_FACTORY not configured');
  }

  try {
    const salt = keccak256(toBytes('zkWallet-default-salt'));
    const walletBytecode = getUserWalletBytecode();

    console.log('Deploying wallet...');
    const hash = await walletClient.sendTransaction({
      to: factoryAddress,
      data: encodeFunctionData({
        abi: walletFactoryAbi,
        functionName: 'deploy_wallet',
        args: [salt, params.owner, walletBytecode, process.env.CONFIDENTIAL_ERC20 as Address],
      }),
    });

    const receipt = await publicClient.waitForTransactionReceipt({ hash });
    console.log('Deployment receipt:', receipt);

    // --- Parse emitted event for address ---
    let deployedWallet: Address | undefined;

    for (const log of receipt.logs) {
      try {
        const decoded = decodeEventLog({
          abi: walletFactoryAbi,
          data: log.data,
          topics: log.topics,
        });

        if (decoded.eventName === 'WalletDeployed') {
          deployedWallet = decoded.args.wallet as Address;
          console.log('Wallet deployed at:', deployedWallet);
          break;
        }
      } catch {}
    }

    if (!deployedWallet) throw new Error('Failed to extract deployed wallet address from logs');
    return deployedWallet;
  } catch (error) {
    console.error('Failed to deploy UserWallet contract:', error);
    throw error;
  }
}

// --- ConfidentialERC20 user registration ---
export async function registerUserPublicKey(
  params: RegisterPublicKeyRequest
): Promise<string> {
  const { walletClient, publicClient } = getDeploymentWallet();

  const pkBytes = Buffer.from(params.publicKey.x.replace('0x', ''), 'hex').slice(0, 32);
  const pkHex = `0x${pkBytes.toString('hex')}`;

  const hash = await walletClient.sendTransaction({
    to: params.confidentialERC20,
    data: encodeFunctionData({
      abi: confidentialERC20Abi,
      functionName: 'register_user_pk',
      args: [pkHex as `0x${string}`],
    }),
  });

  await publicClient.waitForTransactionReceipt({ hash });
  return hash;
}
