import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
    const navigate = useNavigate();

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">
                    Dashboard
                </h1>
                <p className="text-slate-500 mt-1">
                    Manage your lost and found items
                </p>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6">

                {/* PRIMARY ACTION */}
                <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6">
                    <h2 className="text-lg font-semibold text-indigo-700 mb-2">
                        Report Lost Item
                    </h2>
                    <p className="text-slate-600 mb-4">
                        Lost something? Report it and get notified if it’s found.
                    </p>
                    <button
                        onClick={() => navigate("/report-lost")}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-semibold"
                    >
                        Report Lost
                    </button>
                </div>

                {/* SECONDARY */}
                <div className="bg-white border rounded-2xl p-6">
                    <h2 className="text-lg font-semibold mb-2">
                        Report Found Item
                    </h2>
                    <p className="text-slate-500 mb-4">
                        Found an item? Help return it to its owner.
                    </p>
                    <button
                        onClick={() => navigate("/report-found")}
                        className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-lg"
                    >
                        Report Found
                    </button>
                </div>

                {/* TERTIARY */}
                <div className="bg-white border rounded-2xl p-6">
                    <h2 className="text-lg font-semibold mb-2">
                        My Items
                    </h2>
                    <p className="text-slate-500 mb-4">
                        Track items you’ve reported.
                    </p>
                    <button
                        onClick={() => navigate("/my-items")}
                        className="border border-slate-300 hover:bg-slate-100 px-5 py-2 rounded-lg"
                    >
                        View Items
                    </button>
                </div>
            </div>
        </div>
    );
}
