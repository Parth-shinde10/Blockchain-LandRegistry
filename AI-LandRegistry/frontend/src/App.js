import { useEffect, useState } from "react";
import { connectWallet, registerLand, buyLand } from "./blockchain";
import Dashboard from "./Dashboard"; // ✅ Correct path
import './index.css'

function App() {
  const [account, setAccount] = useState(null);
  const [error, setError] = useState(null);

  async function handleConnectWallet() {
    try {
      const wallet = await connectWallet();
      setAccount(wallet);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRegisterLand(landId, ownerName, location, price) {
    try {
      await registerLand(landId, ownerName, location, price);
      alert("✅ Land registered successfully!");
    } catch (err) {
      alert("❌ Error registering land.");
      console.error(err);
    }
  }

  async function handleBuyLand(buyLandId, price) {
    try {
      await buyLand(buyLandId, price);
      alert("✅ Land bought successfully!");
    } catch (err) {
      alert("❌ Error buying land.");
      console.error(err);
    }
  }

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", (accounts) => {
        setAccount(accounts[0] || null);
      });
    }
  }, []);

  return (
    <div>
      {account ? (
        <Dashboard
          account={account}
          onRegister={handleRegisterLand}
          onBuy={handleBuyLand}
        />
      ) : (
        <>
          <button onClick={handleConnectWallet}>Connect MetaMask</button>
          {error && <p style={{ color: "red" }}>{error}</p>}
        </>
      )}
    </div>
  );
}

export default App;
