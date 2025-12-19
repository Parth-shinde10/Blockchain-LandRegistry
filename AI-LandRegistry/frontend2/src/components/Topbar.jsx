import React from "react";
import { AppBar, Toolbar, Typography, Box, IconButton, Avatar } from "@mui/material";
import { AccountBalanceWallet } from "@mui/icons-material";

function Topbar({ account }) {
  return (
    <AppBar
      position="fixed"
      sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" noWrap>
          AI Land Registry
        </Typography>

        <Box display="flex" alignItems="center" gap={2}>
          <Typography variant="body1">
            <AccountBalanceWallet sx={{ mr: 1, verticalAlign: "middle" }} />
            {account}
          </Typography>
          <IconButton>
            <Avatar alt="User" src="" />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Topbar;
