// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem("user");

  // ✅ If not logged in, redirect to login
  if (!user) {
    return <Navigate to="/register" replace />;
  }

  // ✅ Otherwise, allow access
  return children;
};

export default ProtectedRoute;
