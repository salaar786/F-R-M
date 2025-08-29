import React, { useState, useEffect } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Button,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Modal,
  TextField,
} from "@mui/material";
import { Menu as MenuIcon, Edit, Delete, Logout } from "@mui/icons-material";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { db, auth } from "../../firebase";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

const ProductManagement = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [editingId, setEditingId] = useState(null);

  const toggleDrawer = () => setMobileOpen(!mobileOpen);

  const fetchProducts = async () => {
    const snapshot = await getDocs(collection(db, "products"));
    const data = snapshot.docs.map((doc, index) => ({
      id: doc.id,
      serial: index + 1,
      ...doc.data(),
    }));
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddOrEditProduct = async () => {
    if (!productName || !productPrice) {
      Swal.fire("Error", "Please fill all fields", "error");
      return;
    }

    try {
      if (editingId) {
        await updateDoc(doc(db, "products", editingId), {
          name: productName,
          price: Number(productPrice),
        });
        Swal.fire("Success", "Product updated!", "success");
      } else {
        await addDoc(collection(db, "products"), {
          name: productName,
          price: Number(productPrice),
          createdAt: serverTimestamp(),
        });
        Swal.fire("Success", "Product added!", "success");
      }
      setOpenModal(false);
      setProductName("");
      setProductPrice("");
      setEditingId(null);
      fetchProducts();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  const handleEdit = (product) => {
    setProductName(product.name);
    setProductPrice(product.price);
    setEditingId(product.id);
    setOpenModal(true);
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This product will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#388e3c",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      await deleteDoc(doc(db, "products", id));
      fetchProducts();
      Swal.fire("Deleted!", "Product has been deleted.", "success");
    }
  };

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

  const drawer = (
    <Box
      sx={{
        width: drawerWidth,
        bgcolor: "#e0e0e0",
        height: "100vh",
        color: "#333",
      }}
    >
      <Typography variant="h6" sx={{ p: 2, textAlign: "center" }}>
        Admin Panel
      </Typography>
      <List>
        <ListItem button onClick={() => navigate("/admin/dashboard")}>
          <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem button onClick={() => navigate("/admin/branches")}>
          <ListItemText primary="Branches" />
        </ListItem>
        <ListItem button onClick={() => navigate("/admin/products")}>
          <ListItemText primary="Products" />
        </ListItem>
        <ListItem button onClick={() => navigate("/admin/inventory")}>
          <ListItemText primary="Inventory" />
        </ListItem>
        <ListItem button onClick={() => navigate("/admin/employees")}>
          <ListItemText primary="Employees" />
        </ListItem>
        <ListItem button onClick={() => navigate("/admin/offers")}>
          <ListItemText primary="Offers" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      {/* AppBar */}
      <AppBar
        position="fixed"
        sx={{ ml: { sm: drawerWidth }, bgcolor: "#388e3c" }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={toggleDrawer}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          {/* Centered Heading */}
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{
              flexGrow: 1,
              textAlign: "center",
              fontWeight: "bold",
              letterSpacing: 1,
            }}
          >
            Product Management
          </Typography>

          {/* Logout Button */}
          <IconButton color="inherit" onClick={handleLogout}>
            <Logout />
          </IconButton>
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
            "& .MuiDrawer-paper": { width: drawerWidth, bgcolor: "#e0e0e0", color: "#333" },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": { width: drawerWidth, bgcolor: "#e0e0e0", color: "#333" },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` }, mt: 8 }}
      >
        <Button
          variant="contained"
          sx={{ mb: 2, bgcolor: "#388e3c", "&:hover": { bgcolor: "#2e7d32" } }}
          onClick={() => setOpenModal(true)}
        >
          {editingId ? "Update Product" : "Add Product"}
        </Button>

        {/* Product Table */}
        <Paper sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead sx={{ bgcolor: "#388e3c" }}>
              <TableRow>
                <TableCell sx={{ color: "#fff" }}>ID</TableCell>
                <TableCell sx={{ color: "#fff" }}>Name</TableCell>
                <TableCell sx={{ color: "#fff" }}>Price</TableCell>
                <TableCell sx={{ color: "#fff" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.serial}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>₹ {product.price}</TableCell>
                  <TableCell>
                    <IconButton sx={{ color: "#388e3c" }} onClick={() => handleEdit(product)}>
                      <Edit />
                    </IconButton>
                    <IconButton
                      sx={{ color: "#e53935" }}
                      onClick={() => handleDelete(product.id)}
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>

        {/* Modal */}
        <Modal
          open={openModal}
          onClose={() => {
            setOpenModal(false);
            setEditingId(null);
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 400,
              bgcolor: "#f5f5f5",
              borderRadius: 3,
              boxShadow: 24,
              p: 4,
            }}
          >
            <Typography variant="h6" mb={2}>
              {editingId ? "Update Product" : "Add Product"}
            </Typography>
            <TextField
              fullWidth
              label="Product Name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Price"
              type="number"
              value={productPrice}
              onChange={(e) => setProductPrice(e.target.value)}
              margin="normal"
            />
            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2, bgcolor: "#388e3c", "&:hover": { bgcolor: "#2e7d32" } }}
              onClick={handleAddOrEditProduct}
            >
              {editingId ? "Update Product" : "Add Product"}
            </Button>
          </Box>
        </Modal>
      </Box>
    </Box>
  );
};

export default ProductManagement;
