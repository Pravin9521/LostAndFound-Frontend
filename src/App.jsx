import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./auth/Login";
import Register from "./auth/Register";
import Dashboard from "./pages/Dashboard";
import ReportLost from "./pages/user/ReportLost";
import ReportFound from "./pages/user/ReportFound";
import Notifications from "./pages/user/Notifications";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminMatches from "./pages/admin/AdminMatches";
import AdminItems from "./pages/admin/AdminItems";
import AdminSummary from "./pages/admin/AdminSummary";

import AppLayout from "./layouts/AppLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import { useAuth } from "./auth/AuthContext";

import MyItems from "./pages/user/MyItems";

export default function App() {
    const { token } = useAuth();

    return (
        <BrowserRouter>
            <Routes>

                {/* Root */}
                <Route
                    path="/"
                    element={
                        token ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
                    }
                />

                {/* Public Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Routes (User + Admin) */}
                <Route
                    element={
                        <ProtectedRoute>
                            <AppLayout />
                        </ProtectedRoute>
                    }
                >
                    {/* User Routes */}
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/report-lost" element={<ReportLost />} />
                    <Route path="/report-found" element={<ReportFound />} />
                    <Route path="/notifications" element={<Notifications />} />
                    <Route path="/my-items" element={<MyItems />} />

                    {/* Admin Routes */}
                    <Route
                        path="/admin"
                        element={
                            <AdminRoute>
                                <AdminDashboard />
                            </AdminRoute>
                        }
                    />

                    <Route
                        path="/admin/matches"
                        element={
                            <AdminRoute>
                                <AdminMatches />
                            </AdminRoute>
                        }
                    />

                    <Route
                        path="/admin/manage-items"
                        element={
                            <AdminRoute>
                                <AdminItems />
                            </AdminRoute>
                        }
                    />

                    <Route
                        path="/admin/summary"
                        element={
                            <AdminRoute>
                                <AdminSummary />
                            </AdminRoute>
                        }
                    />
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" />} />

            </Routes>
        </BrowserRouter>
    );
}
