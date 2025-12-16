import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const authToken = localStorage.getItem("authToken");
  let userRole = localStorage.getItem("userRole");

  // Extract role from token if localStorage role is missing
  if (authToken && !userRole) {
    if (authToken.startsWith("admin_token_")) userRole = "admin";
    if (authToken.startsWith("user_token_")) userRole = "user";

    // Save role back to localStorage
    if (userRole) localStorage.setItem("userRole", userRole);
  }

  // Not logged in → redirect to login
  if (!authToken) {
    return <Navigate to="/login" replace />;
  }

  // Admin-only route but role is not admin → send 403
  if (adminOnly && userRole !== "admin") {
    return <Navigate to="/403" replace />;
  }

  return children;
};

export default ProtectedRoute;
