const hre = require("hardhat");
async function main() {
  console.log("Deploying LandRegistryV2...");
  const Factory = await hre.ethers.getContractFactory("LandRegistryV2");
  const contract = await Factory.deploy();
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  console.log("Deployed at:", address);
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
