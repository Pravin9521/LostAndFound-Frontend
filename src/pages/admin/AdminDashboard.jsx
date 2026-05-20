import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
    const navigate = useNavigate();

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900">
                    Admin Dashboard
                </h1>
                <p className="text-slate-500 mt-1">
                    Review matches, manage items, and monitor system activity
                </p>
            </div>

            {/* Admin Actions */}
            <div className="grid md:grid-cols-3 gap-6">

                {/* Review Matches */}
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                    <h2 className="text-lg font-semibold text-amber-700 mb-2">
                        Review Matches
                    </h2>
                    <p className="text-slate-600 mb-4">
                        Approve or reject suggested lost–found matches.
                    </p>
                    <button
                        onClick={() => navigate("/admin/matches")}
                        className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2 rounded-lg font-semibold"
                    >
                        View Matches
                    </button>
                </div>

                {/* Manage Items */}
                <div className="bg-white border rounded-2xl p-6">
                    <h2 className="text-lg font-semibold mb-2">
                        Manage Items
                    </h2>
                    <p className="text-slate-500 mb-4">
                        View, update, or remove reported lost and found items.
                    </p>
                    <button
                        onClick={() => navigate("/admin/manage-items")}
                        className="border px-5 py-2 rounded-lg hover:bg-slate-100 font-medium"
                    >
                        Manage Items
                    </button>
                </div>

                {/* System Summary */}
                <div className="bg-white border rounded-2xl p-6">
                    <h2 className="text-lg font-semibold mb-2">
                        System Overview
                    </h2>
                    <p className="text-slate-500 mb-4">
                        View platform statistics and recent admin actions.
                    </p>
                    <button
                        onClick={() => navigate("/admin/summary")}
                        className="border px-5 py-2 rounded-lg hover:bg-slate-100 font-medium"
                    >
                        View Summary
                    </button>
                </div>

            </div>
        </div>
    );
}
