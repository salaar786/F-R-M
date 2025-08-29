import React, { useState } from "react";
import { TextField, Button, Typography, Box, Paper, MenuItem } from "@mui/material";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../../firebase";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../../store/authSlice";
import "../../styles/auth.css";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCred.user, { displayName: name });

      dispatch(setUser({
        uid: userCred.user.uid,
        email: userCred.user.email,
        displayName: name,
        role: role,
      }));

      Swal.fire({
        icon: "success",
        title: "Account Created 🎉",
        text: `Welcome ${name}!`,
      });

      if (role === "admin") navigate("/admin/dashboard");
      else if (role === "manager") navigate("/manager/dashboard");
      else navigate("/user/dashboard");

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: error.message,
      });
    }
  };

  return (
    <Box sx={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #f3f4f6, #e5e7eb)", // light grey gradient
      p: 2,
    }}>
      <Paper elevation={6} sx={{
        p: 4,
        maxWidth: 400,
        width: "100%",
        borderRadius: 3,
        background: "#ffffff", // white card
        boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        color: "#333",
      }}>
        <Typography variant="h4" align="center" sx={{
          fontWeight: "bold",
          mb: 3,
          color: "#374151" // dark grey text
        }}>
          Create Account
        </Typography>

        <form onSubmit={handleRegister}>
          <TextField
            fullWidth
            label="Full Name"
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            InputLabelProps={{ style: { color: "#555" } }}
            InputProps={{ style: { color: "#111" } }}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "#f9fafb" } }}
          />
          <TextField
            fullWidth
            label="Email Address"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            InputLabelProps={{ style: { color: "#555" } }}
            InputProps={{ style: { color: "#111" } }}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "#f9fafb" } }}
          />
          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputLabelProps={{ style: { color: "#555" } }}
            InputProps={{ style: { color: "#111" } }}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "#f9fafb" } }}
          />
          <TextField
            select
            fullWidth
            label="Select Role"
            margin="normal"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            InputLabelProps={{ style: { color: "#555" } }}
            SelectProps={{ style: { color: "#111" } }}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "#f9fafb" } }}
          >
            <MenuItem value="user">User</MenuItem>
            <MenuItem value="manager">Manager</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
          </TextField>

          <Button type="submit" fullWidth variant="contained" sx={{
            mt: 2,
            py: 1.5,
            borderRadius: 3,
            background: "linear-gradient(90deg, #6b7280, #4b5563)", // grey gradient
            fontWeight: "bold",
            textTransform: "none",
            color: "#fff",
            "&:hover": { background: "linear-gradient(90deg, #4b5563, #374151)" },
          }}>
            Register
          </Button>
        </form>

        <Typography align="center" sx={{ mt: 2, color: "#374151" }}>
          Already have an account?{" "}
          <span className="auth-link" onClick={() => navigate("/login")} style={{ cursor: "pointer", fontWeight: "bold", color: "#2563eb" }}>
            Login
          </span>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Register;
