import { useEffect, useState } from "react";
import api from "../../api/axios";
import Loader from "../../components/Loader";
import EmptyState from "../../components/EmptyState";
import StatusBadge from "../../components/StatusBadge";

export default function AdminMatches() {
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);

    useEffect(() => {
        api.get("/admin/matches")
            .then(res => setMatches(res.data))
            .catch(() => {})
            .finally(() => setLoading(false));
    }, []);

    const approveMatch = async (id) => {
        setActionLoading(id);
        try {
            await api.put(`/admin/matches/${id}/approve`);
            setMatches(prev =>
                prev.map(m =>
                    m.id === id ? { ...m, status: "APPROVED" } : m
                )
            );
        } finally {
            setActionLoading(null);
        }
    };

    const rejectMatch = async (id) => {
        setActionLoading(id);
        try {
            await api.put(`/admin/matches/${id}/reject`);
            setMatches(prev =>
                prev.map(m =>
                    m.id === id ? { ...m, status: "REJECTED" } : m
                )
            );
        } finally {
            setActionLoading(null);
        }
    };

    if (loading) return <Loader text="Loading matches..." />;
    if (matches.length === 0)
        return <EmptyState message="No pending matches found." />;

    return (
        <div>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold">
                    Match Review
                </h1>
                <p className="text-slate-500">
                    Approve or reject lost–found matches
                </p>
            </div>

            {/* Table */}
            <div className="overflow-x-auto border rounded-xl">
                <table className="w-full text-sm">
                    <thead className="bg-slate-100">
                    <tr>
                        <th className="px-4 py-3 text-left">Lost Item</th>
                        <th className="px-4 py-3 text-left">Found Item</th>
                        <th className="px-4 py-3 text-left">Location</th>
                        <th className="px-4 py-3 text-left">Status</th>
                        <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                    </thead>

                    <tbody>
                    {matches.map(match => (
                        <tr
                            key={match.id}
                            className="border-t hover:bg-slate-50"
                        >
                            <td className="px-4 py-3 font-medium">
                                {match.lostTitle}
                            </td>

                            <td className="px-4 py-3">
                                {match.foundTitle}
                            </td>

                            <td className="px-4 py-3">
                                {match.location}
                            </td>

                            <td className="px-4 py-3">
                                <StatusBadge status={match.status} />
                            </td>

                            <td className="px-4 py-3 text-right">
                                {match.status === "PENDING" ? (
                                    <div className="flex justify-end gap-2">
                                        <button
                                            disabled={actionLoading === match.id}
                                            onClick={() => approveMatch(match.id)}
                                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md disabled:opacity-50"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            disabled={actionLoading === match.id}
                                            onClick={() => rejectMatch(match.id)}
                                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md disabled:opacity-50"
                                        >
                                            Reject
                                        </button>
                                    </div>
                                ) : (
                                    <span className="text-slate-400 text-xs">
                      Action completed
                    </span>
                                )}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
