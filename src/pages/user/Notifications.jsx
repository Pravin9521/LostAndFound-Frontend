import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function Notifications() {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchNotifications = async () => {
        try {
            setLoading(true);
            const res = await api.get("/notifications");
            setNotifications(res.data || []);
        } catch (err) {
            console.error("Failed to load notifications", err);
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async (id) => {
        try {
            await api.put(`/notifications/${id}/read`);
            setNotifications((prev) =>
                prev.map((n) =>
                    n.id === id ? { ...n, read: true } : n
                )
            );
        } catch (err) {
            console.error("Failed to mark notification as read", err);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    if (loading) {
        return <p className="text-slate-600">Loading notifications...</p>;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Notifications</h1>

            {notifications.length === 0 ? (
                <p className="text-slate-600">No notifications yet.</p>
            ) : (
                <div className="space-y-4">
                    {notifications.map((n) => (
                        <div
                            key={n.id}
                            className={`p-4 rounded-lg shadow border 
                ${n.read ? "bg-white" : "bg-indigo-50 border-indigo-300"}`}
                        >
                            <p className="font-medium">{n.message}</p>

                            <div className="flex justify-between items-center mt-2">
                <span className="text-sm text-slate-500">
                  {new Date(n.createdAt).toLocaleString()}
                </span>

                                {!n.read && (
                                    <button
                                        onClick={() => markAsRead(n.id)}
                                        className="text-sm text-indigo-600 hover:underline"
                                    >
                                        Mark as read
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
