import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "./contractConfig";

// -----------------------------------------------------------------------------
// Utility: Get Provider + Contract
// -----------------------------------------------------------------------------
async function getProviderAndContract() {
  if (!window.ethereum) throw new Error("MetaMask not installed");
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  return new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
}

// -----------------------------------------------------------------------------
// Connect Wallet
// -----------------------------------------------------------------------------
export async function connectWallet() {
  if (!window.ethereum) throw new Error("MetaMask not detected");
  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts",
  });
  return accounts[0];
}

// -----------------------------------------------------------------------------
// Submit Land Registration (pending approval)
// -----------------------------------------------------------------------------
export async function submitRegistration(
  id,
  ownerName,
  location,
  price,
  ipfsHash
) {
  try {
    const contract = await getProviderAndContract();
    const tx = await contract.submitRegistration(
      id,
      ownerName,
      location,
      ethers.parseEther(price),
      ipfsHash
    );
    await tx.wait();
    console.log(`✅ Land ${id} submitted successfully`);
  } catch (err) {
    console.error("🧨 Registration Error:", err);
    alert(err.reason || err.message || "Error during registration");
    throw err;
  }
}

// -----------------------------------------------------------------------------
// Load Pending Lands (Admin Dashboard)
// -----------------------------------------------------------------------------
export async function loadPendingLands() {
  try {
    const contract = await getProviderAndContract();
    const ids = await contract.getPendingIds();
    // 🔧 FIX: convert BigInt -> Number so decoding doesn't fail
    return ids.map((id) => Number(id));
  } catch (err) {
    console.error("Error loading pending lands:", err);
    return [];
  }
}

// -----------------------------------------------------------------------------
// Approve / Reject Land
// -----------------------------------------------------------------------------
export async function approveLand(id) {
  const contract = await getProviderAndContract();
  const tx = await contract.approveRegistration(id);
  return tx.wait();
}

export async function rejectLand(id) {
  const contract = await getProviderAndContract();
  const tx = await contract.rejectRegistration(id);
  return tx.wait();
}

// -----------------------------------------------------------------------------
// Buy Approved Land
// -----------------------------------------------------------------------------
export async function buyLand(id, price) {
  const contract = await getProviderAndContract();
  const tx = await contract.buyLand(id, {
    value: ethers.parseEther(price),
  });
  return tx.wait();
}

// -----------------------------------------------------------------------------
// Verify IPFS Document (admin only)
// -----------------------------------------------------------------------------
export async function verifyDocument(id, ipfsHash) {
  const contract = await getProviderAndContract();
  // In the contract this function already compares the hashes
  return contract.verifyDocument(id, ipfsHash);
}

// -----------------------------------------------------------------------------
// Get single land details
// -----------------------------------------------------------------------------
export async function getLandDetails(id) {
  try {
    const contract = await getProviderAndContract();
    const land = await contract.getLand(id);

    const [
      landId,
      ownerName,
      location,
      price,
      ownerAddress,
      applicant,
      ipfsHash,
      status,
      isAvailable,
    ] = land;

    return {
      id: landId.toString(),
      ownerName,
      location,
      price: ethers.formatEther(price),
      ownerAddress,
      applicant,
      ipfsHash,
      status: Number(status),
      isAvailable,
    };
  } catch (err) {
    console.error("Error fetching land details:", err);
    return null;
  }
}

// -----------------------------------------------------------------------------
// Get all lands (for history table)
// -----------------------------------------------------------------------------
export async function getAllLands(maxId = 1000) {
  try {
    const contract = await getProviderAndContract();
    const lands = [];

    for (let i = 1; i <= maxId; i++) {
      try {
        const land = await contract.getLand(i);
        const [
          landId,
          ownerName,
          location,
          price,
          ownerAddress,
          applicant,
          ipfsHash,
          status,
          isAvailable,
        ] = land;

        // skip empty slots (id == 0)
        if (landId.toString() === "0") continue;

        lands.push({
          id: landId.toString(),
          ownerName,
          location,
          price: ethers.formatEther(price),
          ownerAddress,
          applicant,
          ipfsHash,
          status: Number(status),
          isAvailable,
        });
      } catch {
        // stop when we hit an invalid id
        break;
      }
    }

    return lands;
  } catch (err) {
    console.error("Error fetching all lands:", err);
    return [];
  }
}

// -----------------------------------------------------------------------------
// Get Admin Address
// -----------------------------------------------------------------------------
export async function getAdminAddress() {
  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
    return await contract.getAdmin(); // contract must have getAdmin()
  } catch (err) {
    console.error("Error fetching admin:", err);
    return null;
  }
}
