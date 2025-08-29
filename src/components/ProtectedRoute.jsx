import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

// ✅ Only checks if user is logged in
const ProtectedRoute = ({ children }) => {
  const user = useSelector((state) => state.auth.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
