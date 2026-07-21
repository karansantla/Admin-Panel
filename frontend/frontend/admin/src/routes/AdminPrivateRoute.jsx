import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function AdminPrivateRoute({ children }) {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
        return <Navigate to="/admin/login" replace />;
    }

    try {

        jwtDecode(token);

        if (role !== "admin") {
            return <Navigate to="/admin/login" replace />;
        }

        return children;

    } catch (error) {

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        return <Navigate to="/admin/login" replace />;
    }
}