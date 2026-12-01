import { Navigate, Outlet } from "react-router";
import { getAccessToken } from "../api/auth";

export default function ProtectedRoute() {
    const token = getAccessToken();

    if (!token) {
        return <Navigate to="/login" replace />;
    }
    return <Outlet />;
}