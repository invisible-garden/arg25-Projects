const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);
  console.log("Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());

  const confErc20 = process.env.CONF_ERC20_ADDRESS;

  if (!confErc20) {
    throw new Error(
      "Missing required environment variables: CONF_ERC20_ADDRESS"
    );
  }

  console.log("\nDeployment parameters:");
  console.log("  ConfERC20:", confErc20);

  const Factory = await ethers.getContractFactory("WalletFactory");
  const factory = await Factory.deploy(confErc20);

  await factory.waitForDeployment();
  const address = await factory.getAddress();

  console.log("\n✅ WalletFactory deployed at:", address);

  console.log("\nVerifying contract state:");
  const deployedConfErc20 = await factory.confErc20();

  console.log("  ConfERC20:", deployedConfErc20);

  console.log("\n📝 Save these addresses to your .env file:");
  console.log(`WALLET_FACTORY_ADDRESS=${address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
