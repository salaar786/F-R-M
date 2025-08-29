// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Drawer,
//   IconButton,
//   List,
//   ListItem,
//   ListItemText,
//   AppBar,
//   Toolbar,
//   Typography,
//   Button,
//   Paper,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Modal,
//   TextField,
// } from "@mui/material";
// import { Menu, Edit, Delete, Logout } from "@mui/icons-material";
// import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";
// import { db, auth } from "../../firebase";
// import Swal from "sweetalert2";
// import { useNavigate } from "react-router-dom";

// const BranchManagement = () => {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [branches, setBranches] = useState([]);
//   const [openModal, setOpenModal] = useState(false);
//   const [branchName, setBranchName] = useState("");
//   const [branchLocation, setBranchLocation] = useState("");
//   const [managerId, setManagerId] = useState("");
//   const [editingId, setEditingId] = useState(null);
//   const navigate = useNavigate();

//   const drawerWidth = 240;

//   const toggleDrawer = () => setMobileOpen(!mobileOpen);

//   const fetchBranches = async () => {
//     const branchCol = collection(db, "branches");
//     const branchSnapshot = await getDocs(branchCol);
//     const branchList = branchSnapshot.docs.map((doc, index) => ({
//       id: doc.id,
//       serial: index + 1,
//       ...doc.data(),
//     }));
//     setBranches(branchList);
//   };

//   useEffect(() => {
//     fetchBranches();
//   }, []);

//   const handleAddOrEditBranch = async () => {
//     if (!branchName || !branchLocation || !managerId) {
//       Swal.fire("Error", "Please fill all fields", "error");
//       return;
//     }

//     try {
//       if (editingId) {
//         const docRef = doc(db, "branches", editingId);
//         await updateDoc(docRef, {
//           name: branchName,
//           location: branchLocation,
//           managerId: managerId,
//         });
//         Swal.fire("Success", "Branch updated!", "success");
//       } else {
//         await addDoc(collection(db, "branches"), {
//           name: branchName,
//           location: branchLocation,
//           managerId: managerId,
//         });
//         Swal.fire("Success", "Branch added!", "success");
//       }
//       setOpenModal(false);
//       setBranchName("");
//       setBranchLocation("");
//       setManagerId("");
//       setEditingId(null);
//       fetchBranches();
//     } catch (error) {
//       Swal.fire("Error", error.message, "error");
//     }
//   };

//   const handleDelete = async (id) => {
//     const confirm = await Swal.fire({
//       title: "Are you sure?",
//       text: "You won't be able to revert this!",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes, delete it!",
//     });
//     if (confirm.isConfirmed) {
//       await deleteDoc(doc(db, "branches", id));
//       Swal.fire("Deleted!", "Branch has been deleted.", "success");
//       fetchBranches();
//     }
//   };

//   const handleEdit = (branch) => {
//     setBranchName(branch.name);
//     setBranchLocation(branch.location);
//     setManagerId(branch.managerId);
//     setEditingId(branch.id);
//     setOpenModal(true);
//   };

//   const handleLogout = async () => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "Do you want to logout?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes, logout",
//     });
//     if (result.isConfirmed) {
//       await auth.signOut();
//       navigate("/login");
//     }
//   };

//   const drawer = (
//     <Box sx={{ bgcolor: "#4b1c1c", height: "100%", color: "#fff" }}>
//       <Typography variant="h6" sx={{ p: 2, textAlign: "center" }}>
//         Admin Panel
//       </Typography>
//       <List>
//         <ListItem button onClick={() => navigate("/admin/dashboard")}>
//           <ListItemText primary="Dashboard" />
//         </ListItem>
//         <ListItem button onClick={() => navigate("/admin/branches")}>
//           <ListItemText primary="Branches" />
//         </ListItem>
//         <ListItem button onClick={() => navigate("/admin/products")}>
//           <ListItemText primary="Products" />
//         </ListItem>
//         <ListItem button onClick={() => navigate("/admin/inventory")}>
//           <ListItemText primary="Inventory" />
//         </ListItem>
//         <ListItem button onClick={() => navigate("/admin/employees")}>
//           <ListItemText primary="Employees" />
//         </ListItem>
//         <ListItem button onClick={() => navigate("/admin/offers")}>
//           <ListItemText primary="Offers" />
//         </ListItem>
//       </List>
//     </Box>
//   );

//   return (
//     <Box sx={{ display: "flex" }}>
//       <AppBar position="fixed" sx={{ ml: { sm: `${drawerWidth}px` }, bgcolor: "#7a1f1f" }}>
//         <Toolbar>
//           <IconButton
//             color="inherit"
//             edge="start"
//             sx={{ mr: 2, display: { sm: "none" } }}
//             onClick={toggleDrawer}
//           >
//             <Menu />
//           </IconButton>
//           <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
//             Branch Management
//           </Typography>
//           <IconButton color="inherit" onClick={handleLogout}>
//             <Logout />
//           </IconButton>
//         </Toolbar>
//       </AppBar>

//       <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
//         <Drawer
//           variant="temporary"
//           open={mobileOpen}
//           onClose={toggleDrawer}
//           ModalProps={{ keepMounted: true }}
//           sx={{
//             display: { xs: "block", sm: "none" },
//             "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
//           }}
//         >
//           {drawer}
//         </Drawer>

//         <Drawer
//           variant="permanent"
//           sx={{
//             display: { xs: "none", sm: "block" },
//             "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
//           }}
//           open
//         >
//           {drawer}
//         </Drawer>
//       </Box>

//       <Box
//         component="main"
//         sx={{
//           flexGrow: 1,
//           p: 3,
//           width: { sm: `calc(100% - ${drawerWidth}px)` },
//           mt: 8,
//         }}
//       >
//         <Typography variant="h5" sx={{ mb: 2 }}>
//           Branch List
//         </Typography>

//         <Button
//           variant="contained"
//           sx={{ mb: 2, bgcolor: "#7a1f1f", "&:hover": { bgcolor: "#5c1a1a" } }}
//           onClick={() => setOpenModal(true)}
//         >
//           {editingId ? "Update Branch" : "Add Branch"}
//         </Button>

//         <Paper>
//           <Table>
//             <TableHead sx={{ bgcolor: "#4b1c1c", "& th": { color: "#fff" } }}>
//               <TableRow>
//                 <TableCell>ID</TableCell>
//                 <TableCell>Name</TableCell>
//                 <TableCell>Location</TableCell>
//                 <TableCell>Manager ID</TableCell>
//                 <TableCell>Actions</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {branches.map((branch) => (
//                 <TableRow key={branch.id}>
//                   <TableCell>{branch.serial}</TableCell>
//                   <TableCell>{branch.name}</TableCell>
//                   <TableCell>{branch.location}</TableCell>
//                   <TableCell>{branch.managerId}</TableCell>
//                   <TableCell>
//                     <IconButton color="primary" onClick={() => handleEdit(branch)}>
//                       <Edit />
//                     </IconButton>
//                     <IconButton color="error" onClick={() => handleDelete(branch.id)}>
//                       <Delete />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </Paper>

//         <Modal open={openModal} onClose={() => { setOpenModal(false); setEditingId(null); }}>
//           <Paper
//             sx={{
//               position: "absolute",
//               top: "50%",
//               left: "50%",
//               transform: "translate(-50%, -50%)",
//               width: 400,
//               p: 4,
//               borderRadius: 3,
//               bgcolor: "#f3e9f0",
//             }}
//           >
//             <Typography variant="h6" sx={{ mb: 2 }}>
//               {editingId ? "Update Branch" : "Add Branch"}
//             </Typography>
//             <TextField
//               fullWidth
//               label="Branch Name"
//               value={branchName}
//               onChange={(e) => setBranchName(e.target.value)}
//               sx={{ mb: 2 }}
//             />
//             <TextField
//               fullWidth
//               label="Location"
//               value={branchLocation}
//               onChange={(e) => setBranchLocation(e.target.value)}
//               sx={{ mb: 2 }}
//             />
//             <TextField
//               fullWidth
//               label="Manager ID"
//               value={managerId}
//               onChange={(e) => setManagerId(e.target.value)}
//               sx={{ mb: 2 }}
//             />
//             <Button
//               fullWidth
//               variant="contained"
//               sx={{ bgcolor: "#7a1f1f", "&:hover": { bgcolor: "#5c1a1a" } }}
//               onClick={handleAddOrEditBranch}
//             >
//               {editingId ? "Update Branch" : "Add Branch"}
//             </Button>
//           </Paper>
//         </Modal>
//       </Box>
//     </Box>
//   );
// };

// export default BranchManagement;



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
import StoreIcon from "@mui/icons-material/Store";
import InventoryIcon from "@mui/icons-material/Inventory";
import PeopleIcon from "@mui/icons-material/People";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../firebase";
import Swal from "sweetalert2";
import { collection, getDocs } from "firebase/firestore";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const drawerWidth = 240;

const AdminDashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stats, setStats] = useState({
    branches: 0,
    products: 0,
    orders: 0,
    offers: 0,
  });
  const [chartData, setChartData] = useState([]);
  const navigate = useNavigate();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Fetch counts from Firestore
  const fetchCounts = async () => {
    try {
      const branchesSnap = await getDocs(collection(db, "branches"));
      const productsSnap = await getDocs(collection(db, "products"));
      const offersSnap = await getDocs(collection(db, "offers"));
      const ordersSnap = await getDocs(collection(db, "orders"));

      setStats({
        branches: branchesSnap.size,
        products: productsSnap.size,
        orders: ordersSnap.size,
        offers: offersSnap.size,
      });

      setChartData([
        { name: "Branches", count: branchesSnap.size },
        { name: "Products", count: productsSnap.size },
        { name: "Orders", count: ordersSnap.size },
        { name: "Offers", count: offersSnap.size },
      ]);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCounts();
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
    { text: "Dashboard", icon: <DashboardIcon />, path: "/admin/dashboard" },
    { text: "Branches", icon: <StoreIcon />, path: "/admin/branches" },
    { text: "Products", icon: <InventoryIcon />, path: "/admin/products" },
    { text: "Inventory", icon: <InventoryIcon />, path: "/admin/inventory" },
    { text: "Employees", icon: <PeopleIcon />, path: "/admin/employees" },
    { text: "Offers", icon: <LocalOfferIcon />, path: "/admin/offers" },
  ];

  const drawer = (
    <Box
      sx={{
        height: "100%",
        backdropFilter: "blur(12px)",
        backgroundColor: "rgba(255,255,255,0.7)",
        color: "#333",
      }}
    >
      <Toolbar>
        <Typography variant="h6" noWrap sx={{ fontWeight: "bold", color: "#333" }}>
          Admin Panel
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            onClick={() => navigate(item.path)}
            sx={{
              borderRadius: "12px",
              mx: 1,
              my: 0.5,
              "&:hover": { backgroundColor: "#e0e0e0" },
            }}
          >
            <ListItemIcon sx={{ color: "#555" }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        <ListItem
          button
          onClick={handleLogout}
          sx={{ borderRadius: "12px", mx: 1, "&:hover": { backgroundColor: "#e0e0e0" } }}
        >
          <ListItemIcon sx={{ color: "#555" }}>
            <ExitToAppIcon />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(255,255,255,0.6)",
          color: "#333",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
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
          <Typography
            variant="h5"
            noWrap
            component="div"
            sx={{ fontWeight: "bold", letterSpacing: 1 }}
          >
            🌟 Admin Dashboard
          </Typography>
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
            "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              borderRight: "none",
              backdropFilter: "blur(12px)",
              backgroundColor: "rgba(255,255,255,0.7)",
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` } }}
      >
        <Toolbar />
        <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold", color: "#333" }}>
          Welcome, Admin! 🚀
        </Typography>

        {/* Stats */}
        <Grid container spacing={3}>
          {Object.keys(stats).map((key, index) => (
            <Grid item xs={12} sm={6} md={3} key={key}>
              <Paper
                sx={{
                  p: 2,
                  borderRadius: "16px",
                  backgroundColor: "rgba(255,255,255,0.8)",
                  backdropFilter: "blur(8px)",
                  color: "#333",
                  textAlign: "center",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                }}
              >
                <Typography variant="h6" sx={{ textTransform: "capitalize", color: "#555" }}>
                  {key}
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: "bold", color: "#222" }}>
                  {stats[key]}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Chart */}
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold", color: "#333" }}>
            Overview
          </Typography>
          <Paper
            sx={{
              p: 2,
              height: 300,
              borderRadius: "16px",
              backgroundColor: "rgba(255,255,255,0.8)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#555" />
                <YAxis stroke="#555" />
                <Tooltip />
                <Bar dataKey="count" fill="#8884d8" barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Box>

        {/* Quick Actions */}
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", color: "#333" }}>
            Quick Actions
          </Typography>
          <Button
            variant="contained"
            sx={{
              mt: 2,
              mr: 2,
              borderRadius: "12px",
              backgroundColor: "#8884d8",
              "&:hover": { backgroundColor: "#6c63d3" },
            }}
            onClick={() => navigate("/admin/branches")}
          >
            Manage Branches
          </Button>
          <Button
            variant="contained"
            sx={{
              mt: 2,
              mr: 2,
              borderRadius: "12px",
              backgroundColor: "#82ca9d",
              "&:hover": { backgroundColor: "#5fa87d" },
            }}
            onClick={() => navigate("/admin/products")}
          >
            Manage Products
          </Button>
          <Button
            variant="contained"
            sx={{
              mt: 2,
              mr: 2,
              borderRadius: "12px",
              backgroundColor: "#ffc658",
              "&:hover": { backgroundColor: "#e0a944" },
            }}
            onClick={() => navigate("/admin/offers")}
          >
            Manage Offers
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default AdminDashboard;
