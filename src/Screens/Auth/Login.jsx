// import React, { useState } from "react";
// import { TextField, Button, Typography, Box, Paper, MenuItem } from "@mui/material";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../../firebase";
// import Swal from "sweetalert2";
// import { useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { setUser } from "../../store/authSlice";
// import "../../styles/auth.css";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("user"); 
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const userCredential = await signInWithEmailAndPassword(auth, email, password);
//       const user = userCredential.user;

//       dispatch(setUser({
//         uid: user.uid,
//         email: user.email,
//         role: role,
//       }));

//       Swal.fire({
//         icon: "success",
//         title: "Login Successful 🎉",
//         text: "Welcome back!",
//       });

//       if (role === "admin") navigate("/admin/dashboard");
//       else if (role === "manager") navigate("/manager/dashboard");
//       else navigate("/user/dashboard");

//     } catch (error) {
//       Swal.fire({
//         icon: "error",
//         title: "Login Failed",
//         text: error.message,
//       });
//     }
//   };

//   return (

//  <Box sx={{
//   minHeight: "100vh",
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
//   background: "linear-gradient(135deg, #1a237e, #4a148c)", // dark blue to purple gradient
//   p: 2,
// }}>
//   <Paper elevation={8} sx={{
//     p: 4,
//     maxWidth: 400,
//     width: "100%",
//     borderRadius: 3,
//     boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
//     background: "linear-gradient(to bottom right, #512da8, #673ab7)", // lighter purple box
//     color: "#fff"
//   }}>
//     <Typography variant="h4" align="center" sx={{
//       fontWeight: "bold",
//       mb: 3,
//       color: "#ffeb3b" // yellow heading
//     }}>
//       Welcome Back
//     </Typography>

//     <form onSubmit={handleLogin}>
//       <TextField
//         fullWidth
//         label="Email Address"
//         margin="normal"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         InputLabelProps={{ style: { color: "#fff" } }}
//         InputProps={{ style: { color: "#fff" } }}
//         sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "rgba(255,255,255,0.1)", color: "#fff" } }}
//       />
//       <TextField
//         fullWidth
//         type="password"
//         label="Password"
//         margin="normal"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         InputLabelProps={{ style: { color: "#fff" } }}
//         InputProps={{ style: { color: "#fff" } }}
//         sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "rgba(255,255,255,0.1)", color: "#fff" } }}
//       />
//       <TextField
//         select
//         fullWidth
//         label="Select Role"
//         margin="normal"
//         value={role}
//         onChange={(e) => setRole(e.target.value)}
//         InputLabelProps={{ style: { color: "#fff" } }}
//         SelectProps={{ style: { color: "#fff" } }}
//         sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "rgba(255,255,255,0.1)" } }}
//       >
//         <MenuItem value="user">User</MenuItem>
//         <MenuItem value="manager">Manager</MenuItem>
//         <MenuItem value="admin">Admin</MenuItem>
//       </TextField>

//       <Button type="submit" fullWidth variant="contained" sx={{
//         mt: 2,
//         py: 1.5,
//         borderRadius: 3,
//         background: "linear-gradient(90deg, #303f9f, #512da8)", // blue to purple button
//         fontWeight: "bold",
//         textTransform: "none",
//         color: "#fff",
//         "&:hover": { background: "linear-gradient(90deg, #512da8, #303f9f)" },
//       }}>
//         Login
//       </Button>
//     </form>

//     <Typography align="center" sx={{ mt: 2, color: "#ffeb3b" }}>
//       Don’t have an account?{" "}
//       <span className="auth-link" onClick={() => navigate("/register")} style={{ cursor: "pointer", fontWeight: "bold" }}>
//         Sign Up
//       </span>
//     </Typography>
//   </Paper>
// </Box> 


//   );
// };

// export default Login;



import React, { useState } from "react";
import { TextField, Button, Typography, Box, Paper, MenuItem } from "@mui/material";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../../store/authSlice";
import "../../styles/auth.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); 
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      dispatch(setUser({
        uid: user.uid,
        email: user.email,
        role: role,
      }));

      Swal.fire({
        icon: "success",
        title: "Login Successful 🎉",
        text: "Welcome back!",
      });

      if (role === "admin") navigate("/admin/dashboard");
      else if (role === "manager") navigate("/manager/dashboard");
      else navigate("/user/dashboard");

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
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
      background: "linear-gradient(135deg, #e3f2fd, #bbdefb)", // light blue gradient
      p: 2,
    }}>
      <Paper elevation={6} sx={{
        p: 4,
        maxWidth: 400,
        width: "100%",
        borderRadius: 3,
        boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
        background: "linear-gradient(to bottom right, #ffffff, #e1f5fe)", // light white/blue box
        color: "#333"
      }}>
        <Typography variant="h4" align="center" sx={{
          fontWeight: "bold",
          mb: 3,
          color: "#0288d1" // fresh blue heading
        }}>
          Welcome Back
        </Typography>

        <form onSubmit={handleLogin}>
          <TextField
            fullWidth
            label="Email Address"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            InputLabelProps={{ style: { color: "#0288d1" } }}
            InputProps={{ style: { color: "#333" } }}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "#f1f8ff" } }}
          />
          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputLabelProps={{ style: { color: "#0288d1" } }}
            InputProps={{ style: { color: "#333" } }}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "#f1f8ff" } }}
          />
          <TextField
            select
            fullWidth
            label="Select Role"
            margin="normal"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            InputLabelProps={{ style: { color: "#0288d1" } }}
            SelectProps={{ style: { color: "#333" } }}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "#f1f8ff" } }}
          >
            <MenuItem value="user">User</MenuItem>
            <MenuItem value="manager">Manager</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
          </TextField>

          <Button type="submit" fullWidth variant="contained" sx={{
            mt: 2,
            py: 1.5,
            borderRadius: 3,
            background: "linear-gradient(90deg, #0288d1, #26c6da)", // light blue to teal
            fontWeight: "bold",
            textTransform: "none",
            color: "#fff",
            "&:hover": { background: "linear-gradient(90deg, #26c6da, #0288d1)" },
          }}>
            Login
          </Button>
        </form>

        <Typography align="center" sx={{ mt: 2, color: "#0288d1" }}>
          Don’t have an account?{" "}
          <span
            className="auth-link"
            onClick={() => navigate("/register")}
            style={{ cursor: "pointer", fontWeight: "bold", color: "#26c6da" }}
          >
            Sign Up
          </span>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
