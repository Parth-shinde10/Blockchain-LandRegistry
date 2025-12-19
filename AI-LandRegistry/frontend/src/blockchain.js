import { ethers } from "ethers";
import LandRegistry from "./LandRegistry.json"; // ABI file

// Your deployed contract address
const contractAddress = "0xB42147336b91CCAb0CCA2f13eaC4D054cAc59547";

export async function connectWallet() {
  if (typeof window.ethereum === "undefined") {
    throw new Error("MetaMask is not installed.");
  }
  const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
  return accounts[0];
}

export async function getProviderAndContract() {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed.");
  }
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(contractAddress, LandRegistry.abi, signer);
  return contract;
}

export async function registerLand(landId, ownerName, location, price) {
  const contract = await getProviderAndContract();
  const tx = await contract.registerLand(
    landId,
    ownerName,
    location,
    ethers.parseEther(price)
  );
  return tx.wait();
}

export async function buyLand(landId, price) {
  const contract = await getProviderAndContract();
  const tx = await contract.buyLand(landId, { value: ethers.parseEther(price) });
  return tx.wait();
}
