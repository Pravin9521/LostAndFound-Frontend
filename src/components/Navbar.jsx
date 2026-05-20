import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Navbar() {
    const { role, logout } = useAuth();
    const navigate = useNavigate();
    const [unread, setUnread] = useState(0);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const linkClass = ({ isActive }) =>
        `px-4 py-2 rounded-lg text-sm font-medium transition
     ${
            isActive
                ? "bg-indigo-600 text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }`;

    // fetch unread notifications (users only)
    useEffect(() => {
        if (role && role !== "ADMIN") {
            api.get("/notifications")
                .then(res => {
                    setUnread(res.data.filter(n => !n.read).length);
                })
                .catch(() => {});
        }
    }, [role]);

    return (
        <header className="bg-slate-900 border-b border-slate-800">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

                {/* LEFT SIDE */}
                <div className="flex items-center gap-10">
                    {/* Brand */}
                    <span className="text-xl font-bold tracking-wide text-indigo-400">
            Lost & Found
          </span>

                    {/* Navigation */}
                    <nav className="flex items-center gap-2">
                        <NavLink to="/dashboard" className={linkClass}>
                            Dashboard
                        </NavLink>

                        {role !== "ADMIN" && (
                            <>
                                <NavLink to="/report-lost" className={linkClass}>
                                    Report Lost
                                </NavLink>
                                <NavLink to="/report-found" className={linkClass}>
                                    Report Found
                                </NavLink>
                            </>
                        )}

                        {role === "ADMIN" && (
                            <NavLink to="/admin/matches" className={linkClass}>
                                Matches
                            </NavLink>
                        )}
                    </nav>
                </div>

                {/* RIGHT SIDE */}
                <div className="flex items-center gap-4">
                    {/* Notification Bell */}
                    {role !== "ADMIN" && (
                        <NavLink
                            to="/notifications"
                            className="relative p-2 rounded-full hover:bg-slate-800 transition"
                        >
                            <span className="text-xl">🔔</span>
                            {unread > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-xs px-1.5 rounded-full text-white">
                  {unread}
                </span>
                            )}
                        </NavLink>
                    )}

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-semibold text-white transition"
                    >
                        Logout
                    </button>
                </div>

            </div>
        </header>
    );
}
