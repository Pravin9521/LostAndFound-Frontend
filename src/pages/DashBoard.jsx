import { useAuth } from "../auth/AuthContext";
import UserDashboard from "./user/UserDashboard";
import AdminDashboard from "./admin/AdminDashboard";

export default function Dashboard() {
    const { role } = useAuth();

    return role === "ADMIN"
        ? <AdminDashboard />
        : <UserDashboard />;
}
