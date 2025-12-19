// frontend2/src/components/Sidebar.jsx
import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Description,
  ShoppingCart,
  History,
} from "@mui/icons-material";

const drawerWidth = 240;

function Sidebar({ activePage, onChangePage }) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      <Toolbar />
      <List>
        <ListItem
          button
          selected={activePage === "dashboard"}
          onClick={() => onChangePage("dashboard")}
        >
          <ListItemIcon>
            <DashboardIcon />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>

        <ListItem
          button
          selected={activePage === "register"}
          onClick={() => onChangePage("register")}
        >
          <ListItemIcon>
            <Description />
          </ListItemIcon>
          <ListItemText primary="Register Land" />
        </ListItem>

        <ListItem
          button
          selected={activePage === "buy"}
          onClick={() => onChangePage("buy")}
        >
          <ListItemIcon>
            <ShoppingCart />
          </ListItemIcon>
          <ListItemText primary="Buy Land" />
        </ListItem>

        <ListItem
          button
          selected={activePage === "history"}
          onClick={() => onChangePage("history")}
        >
          <ListItemIcon>
            <History />
          </ListItemIcon>
          <ListItemText primary="History" />
        </ListItem>
      </List>
    </Drawer>
  );
}

export default Sidebar;
