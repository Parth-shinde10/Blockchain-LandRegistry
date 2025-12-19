import React, { useState } from "react";

function Dashboard({ account, onRegister, onBuy }) {
  const [landId, setLandId] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [buyLandId, setBuyLandId] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 flex justify-center items-center gap-2">
          📖 AI Land Registry
        </h1>
        <p className="text-gray-600 mt-2">
          <span className="font-semibold">Connected Wallet:</span> {account}
        </p>
      </header>

      {/* Cards Container */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Register Land Card */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">📝 Register Land</h2>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Land ID"
              value={landId}
              onChange={(e) => setLandId(e.target.value)}
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Owner Name"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Price in ETH"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => onRegister(landId, ownerName, location, price)}
              className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Register Land
            </button>
          </div>
        </div>

        {/* Buy Land Card */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">💰 Buy Land</h2>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Land ID to Buy"
              value={buyLandId}
              onChange={(e) => setBuyLandId(e.target.value)}
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="number"
              placeholder="Price in ETH"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={() => onBuy(buyLandId, price)}
              className="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
            >
              Buy Land
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
