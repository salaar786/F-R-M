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
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db, auth } from "../../firebase";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

const InventoryControl = ({ branchId }) => {
  const navigate = useNavigate();
  const [inventory, setInventory] = useState([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [productName, setProductName] = useState("");
  const [stock, setStock] = useState("");
  const [editingId, setEditingId] = useState(null);

  const toggleDrawer = () => setMobileOpen(!mobileOpen);

  const fetchInventory = async () => {
    if (!branchId) return;
    const snapshot = await getDocs(collection(db, "branches", branchId, "inventory"));
    const data = snapshot.docs.map((doc, index) => ({
      id: doc.id,
      serial: index + 1,
      ...doc.data(),
    }));
    setInventory(data);
  };

  useEffect(() => {
    fetchInventory();
  }, [branchId]);

  const handleAddOrEditInventory = async () => {
    if (!productName || !stock) {
      Swal.fire("Error", "Please fill all fields", "error");
      return;
    }
    try {
      if (editingId) {
        await updateDoc(doc(db, "branches", branchId, "inventory", editingId), {
          productName,
          stock: Number(stock),
        });
        Swal.fire("Success", "Inventory updated!", "success");
      } else {
        await addDoc(collection(db, "branches", branchId, "inventory"), {
          productName,
          stock: Number(stock),
        });
        Swal.fire("Success", "Inventory added!", "success");
      }
      setOpenModal(false);
      setProductName("");
      setStock("");
      setEditingId(null);
      fetchInventory();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  const handleEdit = (item) => {
    setProductName(item.productName);
    setStock(item.stock);
    setEditingId(item.id);
    setOpenModal(true);
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d32f2f",
      cancelButtonColor: "#1976d2",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      await deleteDoc(doc(db, "branches", branchId, "inventory", id));
      fetchInventory();
      Swal.fire("Deleted!", "Inventory item has been deleted.", "success");
    }
  };

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d32f2f",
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
        bgcolor: "linear-gradient(180deg, #e3f2fd, #bbdefb)",
        height: "100vh",
        color: "#333",
        boxShadow: 3,
      }}
    >
      <Typography
        variant="h6"
        sx={{
          p: 2,
          textAlign: "center",
          fontWeight: "bold",
          bgcolor: "#1976d2",
          color: "#fff",
          borderRadius: "0 0 12px 12px",
        }}
      >
        Manager Panel
      </Typography>
      <List>
        {["Dashboard", "Products", "Inventory", "Employees", "Reviews"].map((text, index) => (
          <ListItem
            button
            key={index}
            onClick={() => navigate(`/manager/${text.toLowerCase()}`)}
            sx={{
              "&:hover": { bgcolor: "#bbdefb", borderRadius: 2 },
              mx: 1,
              my: 0.5,
            }}
          >
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", bgcolor: "#f4f6f8", minHeight: "100vh" }}>
      <AppBar
        position="fixed"
        sx={{
          ml: { sm: drawerWidth },
          bgcolor: "linear-gradient(90deg, #1976d2, #42a5f5)",
          boxShadow: 3,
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
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
            📦 Inventory Control
          </Typography>
          <Button
            variant="outlined"
            color="inherit"
            startIcon={<Logout />}
            onClick={handleLogout}
            sx={{
              borderColor: "#fff",
              color: "#fff",
              "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
            }}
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
      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` }, mt: 8 }}
      >
        <Button
          variant="contained"
          sx={{
            mb: 2,
            bgcolor: "linear-gradient(90deg, #42a5f5, #1e88e5)",
            fontWeight: "bold",
            boxShadow: 3,
          }}
          onClick={() => setOpenModal(true)}
        >
          {editingId ? "Update Inventory" : "➕ Add Inventory"}
        </Button>

        <Paper sx={{ overflowX: "auto", borderRadius: 3, boxShadow: 4 }}>
          <Typography
            variant="h6"
            sx={{
              p: 2,
              bgcolor: "linear-gradient(90deg, #64b5f6, #2196f3)",
              color: "#fff",
              borderRadius: "12px 12px 0 0",
              fontWeight: "bold",
            }}
          >
            Inventory List
          </Typography>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#e3f2fd" }}>
                <TableCell sx={{ fontWeight: "bold" }}>ID</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Product Name</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Stock</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {inventory.map((item) => (
                <TableRow key={item.id} hover>
                  <TableCell>{item.serial}</TableCell>
                  <TableCell>{item.productName}</TableCell>
                  <TableCell>{item.stock}</TableCell>
                  <TableCell>
                    <IconButton color="primary" onClick={() => handleEdit(item)}>
                      <Edit />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(item.id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>

        {/* Modal */}
        <Modal open={openModal} onClose={() => { setOpenModal(false); setEditingId(null); }}>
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
            <Typography variant="h6" mb={2} fontWeight="bold">
              {editingId ? "Update Inventory" : "Add Inventory"}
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
              label="Stock"
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              margin="normal"
            />
            <Button
              fullWidth
              variant="contained"
              sx={{
                mt: 2,
                bgcolor: "linear-gradient(90deg, #42a5f5, #1e88e5)",
                fontWeight: "bold",
              }}
              onClick={handleAddOrEditInventory}
            >
              {editingId ? "Update Inventory" : "Add Inventory"}
            </Button>
          </Box>
        </Modal>
      </Box>
    </Box>
  );
};

export default InventoryControl;
