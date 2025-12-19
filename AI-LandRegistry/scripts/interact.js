const hre = require("hardhat");

async function main() {
  const [deployer, newOwner] = await hre.ethers.getSigners();

  // Replace with the deployed contract address from deployment output
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  const LandRegistry = await hre.ethers.getContractFactory("LandRegistry");
  const landRegistry = LandRegistry.attach(contractAddress);

  // ✅ Register new land
  const registerTx = await landRegistry.registerLand(1, "Parth", "Mumbai", 500);
  await registerTx.wait();
  console.log("✅ Land registered!");

  // ✅ Get land info
  const land = await landRegistry.getLand(1);
  console.log("📦 Land info:", land);

  // ✅ Update land price
  const updatePriceTx = await landRegistry.updatePrice(1, 750);
  await updatePriceTx.wait();
  console.log("💰 Price updated to 750");

  // ✅ Transfer ownership
  const transferTx = await landRegistry.transferOwnership(1, newOwner.address);
  await transferTx.wait();
  console.log(`🔁 Ownership transferred to ${newOwner.address}`);

  // ✅ Get lands owned by new owner
  const newOwnerLands = await landRegistry.getLandsByOwner(newOwner.address);
  console.log(`📃 Lands owned by ${newOwner.address}:`, newOwnerLands);
}

main().catch((error) => {
  console.error("❌ Interaction failed:", error);
  process.exitCode = 1;
});
