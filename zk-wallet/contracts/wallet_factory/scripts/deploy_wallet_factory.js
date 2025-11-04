const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);
  console.log("Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());

  const implementation = process.env.IMPLEMENTATION_ADDRESS;
  const entryPoint = process.env.ENTRY_POINT_ADDRESS;
  const confErc20 = process.env.CONF_ERC20_ADDRESS;

  if (!implementation || !entryPoint || !confErc20) {
    throw new Error(
      "Missing required environment variables: IMPLEMENTATION_ADDRESS, ENTRY_POINT_ADDRESS, CONF_ERC20_ADDRESS"
    );
  }

  console.log("\nDeployment parameters:");
  console.log("  Implementation:", implementation);
  console.log("  EntryPoint:", entryPoint);
  console.log("  ConfERC20:", confErc20);

  const Factory = await ethers.getContractFactory("WalletFactory");
  const factory = await Factory.deploy(implementation, entryPoint, confErc20);

  await factory.waitForDeployment();
  const address = await factory.getAddress();

  console.log("\n✅ WalletFactory deployed at:", address);

  console.log("\nVerifying contract state:");
  const deployedImplementation = await factory.implementation();
  const deployedEntryPoint = await factory.entryPoint();
  const deployedConfErc20 = await factory.confErc20();

  console.log("  Implementation:", deployedImplementation);
  console.log("  EntryPoint:", deployedEntryPoint);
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

