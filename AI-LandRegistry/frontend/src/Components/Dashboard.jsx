import React, { useState } from "react";

function Dashboard({ account, onRegister, onBuy }) {
  const [landId, setLandId] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [buyLandId, setBuyLandId] = useState("");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📖 AI Land Registry</h1>
      <p><b>Connected Wallet:</b> {account}</p>

      {/* Register Land */}
      <div style={{ marginTop: "20px" }}>
        <h2>📝 Register Land</h2>
        <input type="text" placeholder="Land ID" value={landId} onChange={(e) => setLandId(e.target.value)} />
        <input type="text" placeholder="Owner Name" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
        <input type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
        <input type="number" placeholder="Price in ETH" value={price} onChange={(e) => setPrice(e.target.value)} />
        <button onClick={() => onRegister(landId, ownerName, location, price)}>Register</button>
      </div>

      {/* Buy Land */}
      <div style={{ marginTop: "20px" }}>
        <h2>💰 Buy Land</h2>
        <input type="text" placeholder="Land ID to Buy" value={buyLandId} onChange={(e) => setBuyLandId(e.target.value)} />
        <button onClick={() => onBuy(buyLandId, price)}>Buy</button>
      </div>
    </div>
  );
}

export default Dashboard;
