import { NFTStorage, File } from "nft.storage";

// 🚨 Replace this with your own API Key from https://nft.storage/manage
const NFT_STORAGE_KEY = "YOUR_NFT_STORAGE_API_KEY";

const client = new NFTStorage({ token: NFT_STORAGE_KEY });

export async function uploadDocument(file) {
  try {
    const metadata = await client.store({
      name: "Land Document",
      description: "Verification paper for land registry",
      image: new File([file], file.name, { type: file.type }),
    });

    // return IPFS CID
    return metadata.ipnft;
  } catch (err) {
    console.error("IPFS upload failed:", err);
    throw new Error("Failed to upload document");
  }
}
