// RoleBasedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const RoleBasedRoute = ({ children, allowedRoles }) => {
  const user = useSelector((state) => state.auth.user);
  console.log("Logged-in user:", user); // Debugging

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // role ko lowercase me convert karke check kar rahe hain
  const userRole = user.role ? user.role.toLowerCase() : "";

  if (allowedRoles && !allowedRoles.map(r => r.toLowerCase()).includes(userRole)) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default RoleBasedRoute;
