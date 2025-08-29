// src/Screens/Admin/Offers.jsx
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
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Modal,
  TextField,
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
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";

const drawerWidth = 240;

const Offers = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [offers, setOffers] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [offerName, setOfferName] = useState("");
  const [product, setProduct] = useState("");
  const [discount, setDiscount] = useState("");
  const [discountType, setDiscountType] = useState("percentage");
  const navigate = useNavigate();

  const toggleDrawer = () => setMobileOpen(!mobileOpen);

  // Fetch offers from Firestore
  const fetchOffers = async () => {
    try {
      const offersSnap = await getDocs(collection(db, "offers"));
      const offersData = offersSnap.docs.map((docItem, index) => ({
        id: docItem.id,
        serial: index + 1,
        ...docItem.data(),
      }));
      setOffers(offersData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchOffers();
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
        background: "linear-gradient(180deg, #eceff1, #cfd8dc)",
        height: "100%",
        color: "#333",
      }}
    >
      <Toolbar>
        <Typography variant="h6" noWrap sx={{ fontWeight: "bold", color: "#01579b" }}>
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
            sx={{ "&:hover": { backgroundColor: "#bbdefb" } }}
          >
            <ListItemIcon sx={{ color: "#01579b" }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        <ListItem button onClick={handleLogout}>
          <ListItemIcon sx={{ color: "#d32f2f" }}>
            <ExitToAppIcon />
          </ListItemIcon>
          <ListItemText primary="Logout" sx={{ color: "#d32f2f", fontWeight: "bold" }} />
        </ListItem>
      </List>
    </Box>
  );

  const handleAddOrEditOffer = async () => {
    if (!offerName || !product || !discount) {
      return Swal.fire("Error", "Fill all fields", "error");
    }

    try {
      if (editingId) {
        const docRef = doc(db, "offers", editingId);
        await updateDoc(docRef, {
          name: offerName,
          product,
          discount,
          discountType,
        });
        Swal.fire("Success", "Offer updated!", "success");
      } else {
        await addDoc(collection(db, "offers"), {
          name: offerName,
          product,
          discount,
          discountType,
        });
        Swal.fire("Success", "Offer added!", "success");
      }
      setOpenModal(false);
      setEditingId(null);
      setOfferName("");
      setProduct("");
      setDiscount("");
      setDiscountType("percentage");
      fetchOffers();
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    }
  };

  const handleEdit = (offer) => {
    setEditingId(offer.id);
    setOfferName(offer.name);
    setProduct(offer.product);
    setDiscount(offer.discount);
    setDiscountType(offer.discountType || "percentage");
    setOpenModal(true);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });
    if (result.isConfirmed) {
      await deleteDoc(doc(db, "offers", id));
      Swal.fire("Deleted!", "Offer has been deleted.", "success");
      fetchOffers();
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          backgroundColor: "#0288d1",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={toggleDrawer}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Offers Management
          </Typography>
          <Button
            color="inherit"
            startIcon={<ExitToAppIcon />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={toggleDrawer}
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

      {/* Main content */}
      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` }, mt: 8 }}
      >
        <Typography variant="h4" gutterBottom sx={{ color: "#01579b", fontWeight: "bold" }}>
          Active Offers
        </Typography>

        <Button
          variant="contained"
          sx={{
            mb: 2,
            backgroundColor: "#0288d1",
            "&:hover": { backgroundColor: "#0277bd" },
          }}
          onClick={() => setOpenModal(true)}
        >
          {editingId ? "Update Offer" : "Add Offer"}
        </Button>

        <Paper sx={{ overflowX: "auto", borderRadius: 2, boxShadow: 3 }}>
          <Table>
            <TableHead sx={{ bgcolor: "#0288d1", "& th": { color: "#fff", fontWeight: "bold" } }}>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Offer Name</TableCell>
                <TableCell>Product/Item</TableCell>
                <TableCell>Discount/Rate</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {offers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No offers available
                  </TableCell>
                </TableRow>
              ) : (
                offers.map((offer) => (
                  <TableRow key={offer.id} hover>
                    <TableCell>{offer.serial}</TableCell>
                    <TableCell>{offer.name}</TableCell>
                    <TableCell>{offer.product}</TableCell>
                    <TableCell>
                      {offer.discountType === "percentage"
                        ? `${offer.discount}%`
                        : `₹ ${offer.discount}`}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        color="primary"
                        sx={{ mr: 1 }}
                        onClick={() => handleEdit(offer)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outlined"
                        color="error"
                        onClick={() => handleDelete(offer.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Paper>

        {/* Modal */}
        <Modal open={openModal} onClose={() => setOpenModal(false)}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 400,
              bgcolor: "#fff",
              borderRadius: 3,
              boxShadow: 24,
              p: 4,
            }}
          >
            <Typography variant="h6" mb={2} sx={{ color: "#01579b" }}>
              {editingId ? "Edit Offer" : "Add Offer"}
            </Typography>
            <TextField
              fullWidth
              label="Offer Name"
              value={offerName}
              onChange={(e) => setOfferName(e.target.value)}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Product/Item"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Discount / Rate"
              type="number"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Discount Type (percentage/fixed)"
              value={discountType}
              onChange={(e) => setDiscountType(e.target.value)}
              margin="normal"
            />
            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2, backgroundColor: "#0288d1", "&:hover": { backgroundColor: "#0277bd" } }}
              onClick={handleAddOrEditOffer}
            >
              {editingId ? "Update Offer" : "Add Offer"}
            </Button>
          </Box>
        </Modal>
      </Box>
    </Box>
  );
};

export default Offers;
