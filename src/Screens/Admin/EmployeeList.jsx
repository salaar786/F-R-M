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

const EmployeeList = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [editingId, setEditingId] = useState(null);

  const toggleDrawer = () => setMobileOpen(!mobileOpen);

  const fetchEmployees = async () => {
    const snapshot = await getDocs(collection(db, "employees"));
    const data = snapshot.docs.map((doc, index) => ({
      id: doc.id,
      serial: index + 1,
      ...doc.data(),
    }));
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAddOrEditEmployee = async () => {
    if (!name || !email || !contact) {
      Swal.fire("Error", "Please fill all fields", "error");
      return;
    }

    try {
      if (editingId) {
        await updateDoc(doc(db, "employees", editingId), { name, email, contact });
        Swal.fire("Success", "Employee updated!", "success");
      } else {
        await addDoc(collection(db, "employees"), { name, email, contact });
        Swal.fire("Success", "Employee added!", "success");
      }
      setOpenModal(false);
      setName("");
      setEmail("");
      setContact("");
      setEditingId(null);
      fetchEmployees();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  const handleEdit = (emp) => {
    setName(emp.name);
    setEmail(emp.email);
    setContact(emp.contact);
    setEditingId(emp.id);
    setOpenModal(true);
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#0288d1",
      cancelButtonColor: "#999",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      await deleteDoc(doc(db, "employees", id));
      fetchEmployees();
      Swal.fire("Deleted!", "Employee has been deleted.", "success");
    }
  };

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#0288d1",
      cancelButtonColor: "#999",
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
        height: "100vh",
        background: "linear-gradient(180deg, #e0f7fa, #b2ebf2)",
        color: "#004d40",
      }}
    >
      <Typography variant="h6" sx={{ p: 2, textAlign: "center", fontWeight: "bold" }}>
        Admin Panel
      </Typography>
      <List>
        {[
          { text: "Dashboard", path: "/admin/dashboard" },
          { text: "Branches", path: "/admin/branches" },
          { text: "Products", path: "/admin/products" },
          { text: "Inventory", path: "/admin/inventory" },
          { text: "Employees", path: "/admin/employees" },
          { text: "Offers", path: "/admin/offers" },
        ].map((item) => (
          <ListItem
            button
            key={item.text}
            onClick={() => navigate(item.path)}
            sx={{
              "&:hover": { bgcolor: "#80deea" },
              borderRadius: 1,
              mx: 1,
              my: 0.5,
            }}
          >
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      {/* Top Bar */}
      <AppBar
        position="fixed"
        sx={{
          ml: { sm: drawerWidth },
          bgcolor: "#0288d1",
          boxShadow: 2,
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
          {/* Center Heading */}
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, textAlign: "center", fontWeight: "bold" }}
          >
            Employee Management
          </Typography>
          {/* Logout with Icon + Text */}
          <Button
            color="inherit"
            startIcon={<Logout />}
            onClick={handleLogout}
            sx={{ fontWeight: "bold" }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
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
            bgcolor: "#0288d1",
            fontWeight: "bold",
            "&:hover": { bgcolor: "#0277bd" },
          }}
          onClick={() => setOpenModal(true)}
        >
          {editingId ? "Update Employee" : "Add Employee"}
        </Button>

        {/* Employee Table */}
        <Paper sx={{ overflowX: "auto", borderRadius: 2, boxShadow: 4 }}>
          <Typography
            variant="h6"
            sx={{
              p: 2,
              bgcolor: "#4dd0e1",
              color: "#004d40",
              borderTopLeftRadius: 8,
              borderTopRightRadius: 8,
              fontWeight: "bold",
            }}
          >
            Employee List
          </Typography>
          <Table>
            <TableHead sx={{ bgcolor: "#0288d1" }}>
              <TableRow>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>ID</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Name</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Email</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Contact</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {employees.map((emp) => (
                <TableRow key={emp.id} hover>
                  <TableCell>{emp.serial}</TableCell>
                  <TableCell>{emp.name}</TableCell>
                  <TableCell>{emp.email}</TableCell>
                  <TableCell>{emp.contact}</TableCell>
                  <TableCell>
                    <IconButton color="primary" onClick={() => handleEdit(emp)}>
                      <Edit />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(emp.id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>

        {/* Add/Edit Modal */}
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
              bgcolor: "#fff",
              borderRadius: 3,
              boxShadow: 24,
              p: 4,
            }}
          >
            <Typography variant="h6" mb={2} fontWeight="bold" color="#0288d1">
              {editingId ? "Update Employee" : "Add Employee"}
            </Typography>
            <TextField
              fullWidth
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Contact"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              margin="normal"
            />
            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2, bgcolor: "#0288d1", "&:hover": { bgcolor: "#0277bd" } }}
              onClick={handleAddOrEditEmployee}
            >
              {editingId ? "Update Employee" : "Add Employee"}
            </Button>
          </Box>
        </Modal>
      </Box>
    </Box>
  );
};

export default EmployeeList;
