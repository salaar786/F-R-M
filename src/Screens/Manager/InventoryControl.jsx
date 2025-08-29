import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";

const InventoryControl = ({ branchId }) => {
  const [inventory, setInventory] = useState([]);
  const [open, setOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [form, setForm] = useState({ product: "", quantity: "" });

  // Fetch inventory
  const fetchInventory = async () => {
    try {
      const snap = await getDocs(collection(db, "branches", branchId, "inventory"));
      const items = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setInventory(items);
    } catch (err) {
      console.error("Error fetching inventory:", err);
    }
  };

  useEffect(() => {
    if (branchId) fetchInventory();
  }, [branchId]);

  // Modal open/close
  const handleOpen = (item = null) => {
    if (item) {
      setCurrentItem(item);
      setForm({ product: item.product, quantity: item.quantity });
    } else {
      setCurrentItem(null);
      setForm({ product: "", quantity: "" });
    }
    setOpen(true);
  };
  const handleClose = () => setOpen(false);

  // Save / Update
  const handleSave = async () => {
    try {
      if (currentItem) {
        const ref = doc(db, "branches", branchId, "inventory", currentItem.id);
        await updateDoc(ref, { product: form.product, quantity: Number(form.quantity) });
      } else {
        await addDoc(collection(db, "branches", branchId, "inventory"), {
          product: form.product,
          quantity: Number(form.quantity),
        });
      }
      fetchInventory();
      handleClose();
    } catch (err) {
      console.error("Error saving inventory:", err);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "branches", branchId, "inventory", id));
      fetchInventory();
    } catch (err) {
      console.error("Error deleting inventory:", err);
    }
  };

  return (
    <Container maxWidth="lg">
      {/* Header */}
      <Box
        sx={{
          mt: 4,
          mb: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          bgcolor: "#e0f2fe", // light blue
          p: 2,
          borderRadius: 2,
          boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
        }}
      >
        <Typography variant="h4" sx={{ color: "#0369a1", fontWeight: "bold" }}>
          Branch Inventory
        </Typography>
        <Button
          variant="contained"
          onClick={() => handleOpen()}
          sx={{
            bgcolor: "#0284c7",
            textTransform: "none",
            borderRadius: 2,
            px: 3,
            "&:hover": { bgcolor: "#0369a1" },
          }}
        >
          + Add Item
        </Button>
      </Box>

      {/* Table */}
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 3,
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
        }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "#f0f9ff" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold", color: "#0369a1" }}>Product</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#0369a1" }}>Quantity</TableCell>
              <TableCell align="right" sx={{ fontWeight: "bold", color: "#0369a1" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {inventory.map((item) => (
              <TableRow
                key={item.id}
                sx={{
                  "&:hover": { bgcolor: "#f9fafb" },
                }}
              >
                <TableCell>{item.product}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell align="right">
                  <Button
                    size="small"
                    onClick={() => handleOpen(item)}
                    sx={{ mr: 1, color: "#0284c7", textTransform: "none" }}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => handleDelete(item.id)}
                    sx={{ textTransform: "none" }}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Modal */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ bgcolor: "#e0f2fe", color: "#0369a1", fontWeight: "bold" }}>
          {currentItem ? "Edit Item" : "Add Item"}
        </DialogTitle>
        <DialogContent sx={{ mt: 1 }}>
          <TextField
            margin="dense"
            label="Product Name"
            fullWidth
            value={form.product}
            onChange={(e) => setForm({ ...form, product: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Quantity"
            type="number"
            fullWidth
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} sx={{ textTransform: "none" }}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            sx={{
              bgcolor: "#0284c7",
              color: "white",
              borderRadius: 2,
              textTransform: "none",
              "&:hover": { bgcolor: "#0369a1" },
            }}
          >
            {currentItem ? "Update" : "Save"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default InventoryControl;
