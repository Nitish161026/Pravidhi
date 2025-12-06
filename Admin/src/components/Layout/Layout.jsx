import React, { useState } from "react";
import "./Layout.css";
import { MdContactSupport } from "react-icons/md";
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
} from "@mui/material";
import {
  DeleteForever as TrashIcon,
  Menu as MenuIcon,
  Feedback as SuggestionsIcon,
  People as UsersIcon,
  Restaurant as RecipesIcon,
  Settings as SettingsIcon,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import "./Layout.css";

const drawerWidth = 240;

const menuItems = [
  { text: "Suggestions", icon: <SuggestionsIcon />, path: "/suggestions" },
  { text: "Users", icon: <UsersIcon />, path: "/users" },
  { text: "Recipes", icon: <RecipesIcon />, path: "/recipes" },
  { text: "Query", icon: <MdContactSupport />, path: "/help" },
  { text: "Trash", icon: <TrashIcon />, path: "/trash" },
  { text: "Settings", icon: <SettingsIcon />, path: "/settings" },
];

const Layout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileImage, setProfileImage] = useState(localStorage.getItem('adminImage') || null);
  const [profileName, setProfileName] = useState(localStorage.getItem('adminName') || 'Admin User');
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    const handleStorageChange = () => {
      setProfileImage(localStorage.getItem('adminImage') || null);
      setProfileName(localStorage.getItem('adminName') || 'Admin User');
    };
    window.addEventListener('storage', handleStorageChange);
    // Also listen for custom event for same-tab updates
    window.addEventListener('profileUpdated', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('profileUpdated', handleStorageChange);
    };
  }, []);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const drawer = (
    <div className="drawer-content">
      <Toolbar className="drawer-header">
        <Box className="drawer-header-box">
          {profileImage ? (
            <Avatar className="drawer-avatar" src={profileImage} />
          ) : (
            <Avatar className="drawer-avatar">{profileName.charAt(0)}</Avatar>
          )}
          <Typography variant="h6" noWrap component="div" className="drawer-title">
            Pravidhi Admin
          </Typography>
        </Box>
      </Toolbar>
      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            onClick={() => navigate(item.path)}
            className={`menu-item ${location.pathname === item.path ? "active" : ""}`}
          >
            <ListItemIcon className="menu-icon">{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <AppBar position="fixed" className="custom-appbar">
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap sx={{ flexGrow: 1 }}>
            {menuItems.find((item) => item.path === location.pathname)?.text ||
              "Admin Panel"}
          </Typography>
          {profileImage ? (
            <img 
              src={profileImage} 
              alt="Admin Profile" 
              style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover', border: '2px solid #ffd700' }}
            />
          ) : (
            <Avatar style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)', color: '#000' }}>
              {profileName.charAt(0)}
            </Avatar>
          )}
        </Toolbar>
      </AppBar>

      {/* Drawer Section */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": { width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": { width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box component="main" className="main-content">
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
