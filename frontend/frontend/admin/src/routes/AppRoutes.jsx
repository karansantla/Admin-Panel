import { Routes, Route, Navigate } from "react-router-dom";

import AdminPrivateRoute from "./AdminPrivateRoute";

import AdminLogin from "../pages/admin/login";
import UserLogin from "../pages/user/login";
import Register from "../pages/user/Register";
import UserDashboard from "../pages/user/Dashboard";

import AdminLayout from "../pages/admin/Dashboard/AdminLayout";
import DashboardHome from "../pages/admin/Dashboard/DashboardHome";
import Products from "../pages/admin/Dashboard/Products";
import ForgotPassword from "../pages/admin/ForgotPassword";
import ResetPassword from "../pages/admin/ResetPassword";

export default function AppRoutes() {
    return (
        <Routes>

            <Route path="/" element={<UserLogin />} />
            <Route path="/login" element={<UserLogin />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<UserDashboard />} />

            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/forgot-password" element={<ForgotPassword />} />
            <Route path="/admin/reset-password/:token" element={<ResetPassword />} />

            <Route
                path="/admin"
                element={
                    <AdminPrivateRoute>
                        <AdminLayout />
                    </AdminPrivateRoute>
                }
            >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<DashboardHome />} />
                <Route path="products" element={<Products />} />
            </Route>

        </Routes>
    );
}