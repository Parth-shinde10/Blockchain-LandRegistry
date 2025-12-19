// frontend2/src/components/Dashboard.jsx
import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  Box,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import {
  Description,
  ShoppingCart,
  AdminPanelSettings,
  CloudUpload,
} from "@mui/icons-material";
import { verifyDocument, getAllLands } from "../blockchain";

function Dashboard({
  activePage, // dashboard / register / buy / history
  onSubmitRegistration,
  onApprove,
  onReject,
  onBuy,
  pendingLands,
  isAdmin, // passed from App
  account, // passed from App (for display)
}) {
  const [landId, setLandId] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [ipfsHash, setIpfsHash] = useState("");
  const [buyLandId, setBuyLandId] = useState("");
  const [lands, setLands] = useState([]);

  // ---------- which sections to show for each page ----------
  const showRegister =
    activePage === "dashboard" || activePage === "register";
  const showBuy = activePage === "dashboard" || activePage === "buy";
  const showHistory =
    activePage === "dashboard" || activePage === "history";

  const isCurrentAdmin = !!isAdmin;
  const showAdminPanel = isCurrentAdmin && activePage === "dashboard";
  // ----------------------------------------------------------

  // Placeholder IPFS upload
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    alert(`📄 Simulated upload: ${file.name}`);
    setIpfsHash("QmFakeUploadedHash123");
  };

  // Fetch all registered lands (uses new getAllLands from blockchain.js)
  const handleViewAllLands = async () => {
    const all = await getAllLands();
    setLands(all);
  };

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Grid container spacing={4}>
        {/* 🏡 Submit Land Registration */}
        {showRegister && (
          <Grid item xs={12} md={6}>
            <Card elevation={4} sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography
                  variant="h6"
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <Description /> Submit Land Registration
                </Typography>
                <Box display="flex" flexDirection="column" gap={2} mt={2}>
                  <TextField
                    label="Land ID"
                    value={landId}
                    onChange={(e) => setLandId(e.target.value)}
                  />
                  <TextField
                    label="Owner Name"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                  />
                  <TextField
                    label="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                  <TextField
                    label="Price in ETH"
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                  <Button
                    component="label"
                    variant="outlined"
                    startIcon={<CloudUpload />}
                  >
                    Upload Document
                    <input
                      hidden
                      type="file"
                      accept=".pdf,.jpg,.png,.docx"
                      onChange={handleFileUpload}
                    />
                  </Button>
                  {ipfsHash && (
                    <Typography variant="body2" color="text.secondary">
                      IPFS Hash: {ipfsHash}
                    </Typography>
                  )}
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() =>
                      onSubmitRegistration(
                        landId,
                        ownerName,
                        location,
                        price,
                        ipfsHash
                      )
                    }
                  >
                    Submit
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        )}

        {/* 💰 Buy Land */}
        {showBuy && (
          <Grid item xs={12} md={6}>
            <Card elevation={4} sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography
                  variant="h6"
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <ShoppingCart /> Buy Land
                </Typography>
                <Box display="flex" flexDirection="column" gap={2} mt={2}>
                  <TextField
                    label="Land ID to Buy"
                    value={buyLandId}
                    onChange={(e) => setBuyLandId(e.target.value)}
                  />
                  <TextField
                    label="Price in ETH"
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => onBuy(buyLandId, price)}
                  >
                    Buy
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        )}

        {/* 🧑‍⚖️ Admin Panel – now only on Dashboard when isAdmin === true */}
        {showAdminPanel && (
          <Grid item xs={12}>
            <Card elevation={4} sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography
                  variant="h6"
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <AdminPanelSettings /> Admin Panel (Approve / Reject / Verify)
                </Typography>

                {account && (
                  <Typography variant="body2" sx={{ mt: 1, mb: 1 }}>
                    Connected as admin: <b>{account}</b>
                  </Typography>
                )}

                <List>
                  {pendingLands.length === 0 ? (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 2 }}
                    >
                      No pending lands
                    </Typography>
                  ) : (
                    pendingLands.map((id) => (
                      <ListItem key={id} divider>
                        <ListItemText primary={`Land ID: ${id}`} />
                        <ListItemSecondaryAction>
                          <Button
                            variant="outlined"
                            color="secondary"
                            sx={{ mr: 1 }}
                            onClick={async () => {
                              const hash = prompt(
                                "Enter IPFS Hash to verify:"
                              );
                              if (!hash) return alert("IPFS hash required");
                              const valid = await verifyDocument(id, hash);
                              alert(
                                valid
                                  ? `✅ Valid document for Land ${id}`
                                  : `❌ Invalid document`
                              );
                            }}
                          >
                            Verify
                          </Button>
                          <IconButton
                            color="success"
                            onClick={() => onApprove(id)}
                          >
                            ✅
                          </IconButton>
                          <IconButton
                            color="error"
                            onClick={() => onReject(id)}
                          >
                            ❌
                          </IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))
                  )}
                </List>
              </CardContent>
            </Card>
          </Grid>
        )}

        {/* 🏠 View All Lands Table / History */}
        {showHistory && (
          <Grid item xs={12}>
            <Card elevation={4} sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  🏠 View All Registered Lands
                </Typography>
                <Button
                  variant="outlined"
                  onClick={handleViewAllLands}
                  sx={{ mb: 2 }}
                >
                  Load All Lands
                </Button>

                {lands.length > 0 ? (
                  <TableContainer component={Paper}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Land ID</TableCell>
                          <TableCell>Owner Name</TableCell>
                          <TableCell>Location</TableCell>
                          <TableCell>Price (ETH)</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell>Available</TableCell>
                          <TableCell>IPFS Hash</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {lands.map((land) => (
                          <TableRow key={land.id}>
                            <TableCell>{land.id}</TableCell>
                            <TableCell>{land.ownerName}</TableCell>
                            <TableCell>{land.location}</TableCell>
                            <TableCell>{land.price}</TableCell>
                            <TableCell>
                              {land.status === 1
                                ? "Pending"
                                : land.status === 2
                                ? "Approved"
                                : land.status === 3
                                ? "Rejected"
                                : "None"}
                            </TableCell>
                            <TableCell>
                              {land.isAvailable ? "✅" : "❌"}
                            </TableCell>
                            <TableCell>{land.ipfsHash}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    No land records found yet.
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}

export default Dashboard;
