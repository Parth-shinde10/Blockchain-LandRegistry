// frontend2/src/App.jsx
import React, { useEffect, useState, useCallback } from "react";
import {
  Box,
  Toolbar,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./components/Dashboard";

import {
  connectWallet,
  submitRegistration,
  buyLand,
  loadPendingLands,
  approveLand,
  rejectLand,
} from "./blockchain";

function App() {
  const [account, setAccount] = useState("");
  const [isAdmin, setIsAdmin] = useState(true); // ✅ just treat connected wallet as admin
  const [pendingLands, setPendingLands] = useState([]);
  const [activePage, setActivePage] = useState("dashboard");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState("success");

  // ----------------------------------------------------
  // INITIALISE (connect wallet + load pending lands)
  // ----------------------------------------------------
  const initApp = useCallback(async () => {
    try {
      const acc = await connectWallet();
      setAccount(acc);

      // ❗ We are *not* calling getAdmin / getAdminAddress anymore.
      // For your project demo, the connected account will be the admin.
      setIsAdmin(true);

      const ids = await loadPendingLands();
      setPendingLands(ids);
    } catch (err) {
      console.error("Init error:", err);
      setMessage("⚠️ Please install or unlock MetaMask to continue");
      setSeverity("error");
    }
  }, []);

  useEffect(() => {
    initApp();
  }, [initApp]);

  // ----------------------------------------------------
  // HANDLERS
  // ----------------------------------------------------
  const handleSubmitRegistration = async (id, owner, loc, price, ipfsHash) => {
    try {
      setLoading(true);
      await submitRegistration(id, owner, loc, price, ipfsHash);
      setMessage(`✅ Land #${id} submitted for approval`);
      setSeverity("success");
      setPendingLands(await loadPendingLands());
    } catch (err) {
      console.error(err);
      setMessage(`❌ Registration failed: ${err.message || err}`);
      setSeverity("error");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      setLoading(true);
      await approveLand(id);
      setMessage(`✅ Land #${id} approved successfully`);
      setSeverity("success");
      setPendingLands(await loadPendingLands());
    } catch (err) {
      console.error(err);
      setMessage(`❌ Approval failed: ${err.message || err}`);
      setSeverity("error");
    } finally {
      setLoading(false);
    }
  };

  const handleReject = async (id) => {
    try {
      setLoading(true);
      await rejectLand(id);
      setMessage(`⚠️ Land #${id} registration rejected`);
      setSeverity("info");
      setPendingLands(await loadPendingLands());
    } catch (err) {
      console.error(err);
      setMessage(`❌ Rejection failed: ${err.message || err}`);
      setSeverity("error");
    } finally {
      setLoading(false);
    }
  };

  const handleBuy = async (id, price) => {
    try {
      setLoading(true);
      await buyLand(id, price);
      setMessage(`🎉 Land #${id} bought successfully!`);
      setSeverity("success");
    } catch (err) {
      console.error(err);
      setMessage(`❌ Purchase failed: ${err.message || err}`);
      setSeverity("error");
    } finally {
      setLoading(false);
    }
  };

  // ----------------------------------------------------
  // RENDER
  // ----------------------------------------------------
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar activePage={activePage} onChangePage={setActivePage} />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Topbar account={account} isAdmin={isAdmin} />
        <Toolbar />

        {/* Loading overlay */}
        {loading && (
          <Box
            sx={{
              position: "fixed",
              inset: 0,
              bgcolor: "rgba(255,255,255,0.7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 2000,
            }}
          >
            <CircularProgress />
          </Box>
        )}

        {/* Main dashboard content */}
        <Dashboard
          activePage={activePage}
          onSubmitRegistration={handleSubmitRegistration}
          onApprove={handleApprove}
          onReject={handleReject}
          onBuy={handleBuy}
          pendingLands={pendingLands}
          isAdmin={isAdmin}
          account={account}
        />

        {/* Snackbar alerts */}
        <Snackbar
          open={!!message}
          autoHideDuration={4000}
          onClose={() => setMessage("")}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            onClose={() => setMessage("")}
            severity={severity}
            sx={{ width: "100%" }}
          >
            {message}
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
}

export default App;
