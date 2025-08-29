
// src/Screens/Manager/ManagerDashboard.jsx
import React, { useState, useEffect } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  CssBaseline,
  Divider,
  Grid,
  Paper,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import PeopleIcon from "@mui/icons-material/People";
import RateReviewIcon from "@mui/icons-material/RateReview";
import StoreIcon from "@mui/icons-material/Store";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import { useNavigate, Outlet } from "react-router-dom";
import { auth, db } from "../../firebase";
import Swal from "sweetalert2";
import { collection, getDocs } from "firebase/firestore";

const drawerWidth = 240;

const ManagerDashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stats, setStats] = useState({
    products: 0,
    inventory: 0,
    employees: 0,
    reviews: 0,
    orders: 0,
    revenue: 0,
  });

  const navigate = useNavigate();

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const fetchStats = async () => {
    try {
      const productsSnap = await getDocs(collection(db, "products"));
      const inventorySnap = await getDocs(collection(db, "branches"));
      const employeesSnap = await getDocs(collection(db, "employees"));
      const reviewsSnap = await getDocs(collection(db, "reviews"));
      // Dummy values for orders & revenue
      const ordersSnap = 120;
      const revenueSnap = 54000;

      setStats({
        products: productsSnap.size,
        inventory: inventorySnap.size,
        employees: employeesSnap.size,
        reviews: reviewsSnap.size,
        orders: ordersSnap,
        revenue: revenueSnap,
      });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, logout",
    });
    if (result.isConfirmed) {
      await auth.signOut();
      navigate("/login");
    }
  };

  const menuItems = [
    { text: "Global Products", icon: <StoreIcon />, path: "/manager/products" },
    { text: "Inventory", icon: <InventoryIcon />, path: "/manager/inventory" },
    { text: "Employees", icon: <PeopleIcon />, path: "/manager/employees" },
    { text: "Reviews", icon: <RateReviewIcon />, path: "/manager/reviews" },
  ];

  const drawer = (
    <Box sx={{ backgroundColor: "#1E1E2F", height: "100%", color: "#fff" }}>
      <Toolbar>
        <Typography variant="h6" noWrap>
          Manager Panel
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            onClick={() => navigate(item.path)}
            sx={{ "&:hover": { backgroundColor: "#3E3E55" } }}
          >
            <ListItemIcon sx={{ color: "#fff" }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  // ✅ Cards ke liye icons
  const cardIcons = {
    products: <StoreIcon fontSize="large" />,
    inventory: <InventoryIcon fontSize="large" />,
    employees: <PeopleIcon fontSize="large" />,
    reviews: <RateReviewIcon fontSize="large" />,
    orders: <ShoppingCartIcon fontSize="large" />,
    revenue: <MonetizationOnIcon fontSize="large" />,
  };

  // ✅ Cards ke liye alag-alag colors
  const cardColors = ["#3F51B5", "#009688", "#FF9800", "#9C27B0", "#F44336", "#4CAF50"];

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          background: "linear-gradient(90deg, #1E1E2F, #3E3E55)",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Manager Dashboard
          </Typography>
          <Button
            color="inherit"
            onClick={handleLogout}
            startIcon={<ExitToAppIcon />}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />

        {/* ✅ Dashboard Welcome */}
        <Typography variant="h4" gutterBottom>
          Welcome, Manager!
        </Typography>
        <Grid container spacing={3}>
          {Object.keys(stats).map((key, index) => (
            <Grid item xs={12} sm={6} md={4} key={key}>
              <Paper
                sx={{
                  p: 3,
                  backgroundColor: cardColors[index % cardColors.length],
                  color: "#fff",
                  textAlign: "center",
                  borderRadius: "16px",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
                  },
                }}
              >
                <Box sx={{ mb: 1 }}>{cardIcons[key]}</Box>
                <Typography variant="h6" sx={{ textTransform: "capitalize" }}>
                  {key}
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                  {stats[key]}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* ✅ Nested pages render honge yahan */}
        <Outlet />
      </Box>
    </Box>
  );
};

export default ManagerDashboard;
