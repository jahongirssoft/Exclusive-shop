import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AdminAuthContext } from "../../context/AdminAuthContext.jsx";

export default function AdminProtectedRoute() {
  const { isAuthenticated } = useContext(AdminAuthContext);
  // If authenticated, render nested routes, otherwise redirect to admin login
  return isAuthenticated ? <Outlet /> : <Navigate to="/admin/login" replace />;
}
