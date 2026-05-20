import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AppLayout() {
    return (
        <div className="min-h-screen bg-slate-100">
            <Navbar />
            <main className="max-w-7xl mx-auto p-6">
                <Outlet />
            </main>
        </div>
    );
}
