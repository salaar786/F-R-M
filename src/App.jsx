import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Auth Screens
import Login from "./Screens/Auth/Login";
import Register from "./Screens/Auth/Register";

// User Screens
import UserDashboard from "./Screens/User/UserDashboard";
import ProductList from "./Screens/User/ProductList";
import OrderForm from "./Screens/User/OrderForm";
import ReviewForm from "./Screens/User/ReviewForm";

// Admin Screens
import AdminDashboard from "./Screens/Admin/AdminDashboard";
import BranchManagement from "./Screens/Admin/BranchManagement";
import ProductManagement from "./Screens/Admin/ProductManagement";
import InventoryManagement from "./Screens/Admin/InventoryManagement";
import EmployeeList from "./Screens/Admin/EmployeeList";
import Offers from "./Screens/Admin/Offers";

// Manager Screens
import ManagerDashboard from "./Screens/Manager/ManagerDashboard";
import ProductListView from "./Screens/Manager/ProductListView";
import InventoryControl from "./Screens/Manager/InventoryControl";
import EmployeeManagement from "./Screens/Manager/EmployeeManagement";
import ReviewsView from "./Screens/Manager/ReviewsView";

// Routes Components
import RoleBasedRoute from "./components/RoleBasedRoute";
// import ProductListView from "./Screens/Manager/ProductListView";

const App = () => {
  return (
    <Routes>
      {/* Default Redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* User Routes */}
      <Route
        path="/user/dashboard"
        element={
          <RoleBasedRoute allowedRoles={["user"]}>
            <UserDashboard />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/user/products"
        element={
          <RoleBasedRoute allowedRoles={["user"]}>
            <ProductList />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/user/order"
        element={
          <RoleBasedRoute allowedRoles={["user"]}>
            <OrderForm />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/user/review"
        element={
          <RoleBasedRoute allowedRoles={["user"]}>
            <ReviewForm />
          </RoleBasedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <RoleBasedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/admin/branches"
        element={
          <RoleBasedRoute allowedRoles={["admin"]}>
            <BranchManagement />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/admin/products"
        element={
          <RoleBasedRoute allowedRoles={["admin"]}>
            <ProductManagement />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/admin/inventory"
        element={
          <RoleBasedRoute allowedRoles={["admin"]}>
            <InventoryManagement />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/admin/employees"
        element={
          <RoleBasedRoute allowedRoles={["admin"]}>
            <EmployeeList />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/admin/offers"
        element={
          <RoleBasedRoute allowedRoles={["admin"]}>
            <Offers />
          </RoleBasedRoute>
        }
      />

      {/* Manager Routes */}
      <Route
        path="/manager/dashboard"
        element={
          <RoleBasedRoute allowedRoles={["manager"]}>
            <ManagerDashboard />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/manager/products"
        element={
          <RoleBasedRoute allowedRoles={["manager"]}>
            <ProductListView /> {/* ✅ Updated here */}
          </RoleBasedRoute>
        }
      />
      <Route
        path="/manager/inventory"
        element={
          <RoleBasedRoute allowedRoles={["manager"]}>
            <InventoryControl />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/manager/employees"
        element={
          <RoleBasedRoute allowedRoles={["manager"]}>
            <EmployeeManagement />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/manager/reviews"
        element={
          <RoleBasedRoute allowedRoles={["manager"]}>
            <ReviewsView />
          </RoleBasedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default App;
