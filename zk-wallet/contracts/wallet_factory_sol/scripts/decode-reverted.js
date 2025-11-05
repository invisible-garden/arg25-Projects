const { ethers } = require("ethers"); // 👈 use ethers directly, not from hardhat

async function main() {
  const txHash = "0x56eb1a54f7ec9a3b8c8db7d1b5f868a0da64a2ba2b99dd9ead2b5c54e8293a7b";
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8547");

  const tx = await provider.getTransaction(txHash);
  const receipt = await provider.getTransactionReceipt(txHash);

  console.log("📦 Transaction found:");
  console.log("  From:", tx.from);
  console.log("  To:", tx.to);

  try {
    // Re-run locally at same block height to get revert reason
    await provider.call(tx, receipt.blockNumber);
    console.log("✅ No revert detected");
  } catch (err) {
    console.log("❌ Revert detected!");
    if (err.data) {
      console.log("Raw revert data:", err.data);
      // If it matches Error(string)
      try {
        const reason = ethers.AbiCoder.defaultAbiCoder().decode(["string"], "0x" + err.data.slice(10));
        console.log("Decoded revert reason:", reason[0]);
      } catch {
        console.log("Could not decode revert reason — possibly system-level revert.");
      }
    } else {
      console.log(err);
    }
  }
}

main().catch(console.error);
