
// // import React, { useState } from "react";
// // import {
// //   AppBar,
// //   Toolbar,
// //   Typography,
// //   IconButton,
// //   Drawer,
// //   List,
// //   ListItem,
// //   ListItemText,
// //   Box,
// //   CssBaseline,
// //   Divider,
// // } from "@mui/material";
// // import MenuIcon from "@mui/icons-material/Menu";
// // import { useNavigate } from "react-router-dom";
// // import { signOut } from "firebase/auth";
// // import { auth } from "../../firebase";

// // const drawerWidth = 240;

// // const UserDashboard = () => {
// //   const [mobileOpen, setMobileOpen] = useState(false);
// //   const navigate = useNavigate();

// //   const handleDrawerToggle = () => {
// //     setMobileOpen(!mobileOpen);
// //   };

// //   const handleLogout = async () => {
// //     await signOut(auth);
// //     navigate("/login");
// //   };

// //   const drawer = (
// //     <div style={{ backgroundColor: "#ffffff", height: "100%", color: "#333" }}>
// //       <Toolbar>
// //         <Typography variant="h6" sx={{ fontWeight: "bold", color: "#2563eb" }}>
// //           USER MENU
// //         </Typography>
// //       </Toolbar>
// //       <Divider />
// //       <List>
// //         <ListItem button onClick={() => navigate("/user/products")}>
// //           <ListItemText primary="Products" />
// //         </ListItem>
// //         <ListItem button onClick={() => navigate("/user/order")}>
// //           <ListItemText primary="Place Order" />
// //         </ListItem>
// //         <ListItem button onClick={() => navigate("/user/review")}>
// //           <ListItemText primary="Reviews" />
// //         </ListItem>
// //       </List>
// //     </div>
// //   );

// //   return (
// //     <Box sx={{ display: "flex" }}>
// //       <CssBaseline />
// //       <AppBar
// //         position="fixed"
// //         sx={{
// //           width: { sm: `calc(100% - ${drawerWidth}px)` },
// //           ml: { sm: `${drawerWidth}px` },
// //           background: "linear-gradient(90deg, #3b82f6, #2563eb)", // light blue gradient
// //           color: "#fff",
// //         }}
// //       >
// //         <Toolbar>
// //           <IconButton
// //             color="inherit"
// //             edge="start"
// //             onClick={handleDrawerToggle}
// //             sx={{ mr: 2, display: { sm: "none" } }}
// //           >
// //             <MenuIcon />
// //           </IconButton>
// //           <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
// //             Welcome, User
// //           </Typography>
// //           <Typography
// //             variant="button"
// //             onClick={handleLogout}
// //             sx={{ cursor: "pointer", fontWeight: "bold" }}
// //           >
// //             Logout
// //           </Typography>
// //         </Toolbar>
// //       </AppBar>

// //       {/* Sidebar */}
// //       <Box
// //         component="nav"
// //         sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
// //       >
// //         <Drawer
// //           variant="temporary"
// //           open={mobileOpen}
// //           onClose={handleDrawerToggle}
// //           ModalProps={{ keepMounted: true }}
// //           sx={{
// //             display: { xs: "block", sm: "none" },
// //             "& .MuiDrawer-paper": {
// //               boxSizing: "border-box",
// //               width: drawerWidth,
// //             },
// //           }}
// //         >
// //           {drawer}
// //         </Drawer>
// //         <Drawer
// //           variant="permanent"
// //           sx={{
// //             display: { xs: "none", sm: "block" },
// //             "& .MuiDrawer-paper": {
// //               boxSizing: "border-box",
// //               width: drawerWidth,
// //               backgroundColor: "#ffffff",
// //               borderRight: "1px solid #e5e7eb",
// //             },
// //           }}
// //           open
// //         >
// //           {drawer}
// //         </Drawer>
// //       </Box>

// //       {/* Main Content */}
// //       <Box
// //         component="main"
// //         sx={{
// //           flexGrow: 1,
// //           p: 3,
// //           backgroundColor: "#f9fafb",
// //           minHeight: "100vh",
// //         }}
// //       >
// //         <Toolbar />
// //         <Typography
// //           variant="h4"
// //           sx={{
// //             color: "#111827",
// //             mb: 3,
// //             fontWeight: "bold",
// //             letterSpacing: 1,
// //             textTransform: "uppercase", // capital letters
// //           }}
// //         >
// //           Dashboard
// //         </Typography>

// //         {/* Cards */}
// //         <Box
// //           sx={{
// //             display: "flex",
// //             flexWrap: "wrap",
// //             gap: 2,
// //           }}
// //         >
// //           <Box
// //             sx={{
// //               flex: "1 1 250px",
// //               p: 3,
// //               borderRadius: 2,
// //               backgroundColor: "#ffffff",
// //               color: "#2563eb",
// //               boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
// //             }}
// //           >
// //             <Typography variant="h6" sx={{ fontWeight: "bold" }}>
// //               Total Orders
// //             </Typography>
// //             <Typography variant="h4" sx={{ fontWeight: "bold" }}>
// //               40
// //             </Typography>
// //           </Box>
// //           <Box
// //             sx={{
// //               flex: "1 1 250px",
// //               p: 3,
// //               borderRadius: 2,
// //               backgroundColor: "#ffffff",
// //               color: "#16a34a",
// //               boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
// //             }}
// //           >
// //             <Typography variant="h6" sx={{ fontWeight: "bold" }}>
// //               Pending Reviews
// //             </Typography>
// //             <Typography variant="h4" sx={{ fontWeight: "bold" }}>
// //               8
// //             </Typography>
// //           </Box>
// //         </Box>
// //       </Box>
// //     </Box>
// //   );
// // };

// // export default UserDashboard;




// // src/Screens/User/ProductList.jsx



import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
  CssBaseline,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";

const drawerWidth = 240;

const UserDashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const drawer = (
    <div
      style={{
        background: "linear-gradient(180deg, #3b82f6, #9333ea)", // Blue → Purple
        height: "100%",
        color: "#fff",
      }}
    >
      <Toolbar>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          USER MENU
        </Typography>
      </Toolbar>
      <Divider sx={{ backgroundColor: "rgba(255,255,255,0.2)" }} />
      <List>
        <ListItem
          button
          onClick={() => navigate("/user/products")}
          sx={{
            "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
          }}
        >
          <ListItemText primary="Products" />
        </ListItem>
        <ListItem
          button
          onClick={() => navigate("/user/order")}
          sx={{
            "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
          }}
        >
          <ListItemText primary="Place Order" />
        </ListItem>
        <ListItem
          button
          onClick={() => navigate("/user/review")}
          sx={{
            "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
          }}
        >
          <ListItemText primary="Reviews" />
        </ListItem>
      </List>
    </div>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          background: "linear-gradient(90deg, #2563eb, #9333ea)", // Blue → Purple
          color: "#fff",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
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
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
            Welcome, User
          </Typography>
          <Typography
            variant="button"
            onClick={handleLogout}
            sx={{
              cursor: "pointer",
              fontWeight: "bold",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            Logout
          </Typography>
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
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              background: "linear-gradient(180deg, #3b82f6, #9333ea)",
              color: "#fff",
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
        sx={{
          flexGrow: 1,
          p: 3,
          backgroundColor: "#f9fafb",
          minHeight: "100vh",
        }}
      >
        <Toolbar />
        <Typography
          variant="h4"
          sx={{
            color: "#111827",
            mb: 3,
            fontWeight: "bold",
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        >
          Dashboard
        </Typography>

        {/* Cards */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Box
            sx={{
              flex: "1 1 250px",
              p: 3,
              borderRadius: 2,
              backgroundColor: "#2563eb", // Blue
              color: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Total Orders
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
              40
            </Typography>
          </Box>
          <Box
            sx={{
              flex: "1 1 250px",
              p: 3,
              borderRadius: 2,
              backgroundColor: "#16a34a", // Green
              color: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Pending Reviews
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
              8
            </Typography>
          </Box>
          <Box
            sx={{
              flex: "1 1 250px",
              p: 3,
              borderRadius: 2,
              backgroundColor: "#f97316", // Orange
              color: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Messages
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
              12
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default UserDashboard;
