import { useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function ReportLost() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [location, setLocation] = useState("");
    const [category, setCategory] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.post("/items/lost", {
                title,
                description,
                location,
                category
            });
            navigate("/dashboard");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold">Report Lost Item</h1>
                <p className="text-slate-500">
                    Provide details to help identify your lost item
                </p>
            </div>

            {/* Form Card */}
            <form
                onSubmit={submit}
                className="bg-white border rounded-2xl p-6 space-y-5"
            >
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Item Title
                    </label>
                    <input
                        required
                        className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                        placeholder="e.g. Black Wallet"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">
                        Description
                    </label>
                    <textarea
                        rows={4}
                        className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                        placeholder="Brand, color, unique marks..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Location
                        </label>
                        <input
                            required
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="Campus, Station, Mall..."
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Category
                        </label>
                        <input
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="Electronics, Documents..."
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />
                    </div>
                </div>

                <button
                    disabled={loading}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold disabled:opacity-50"
                >
                    {loading ? "Submitting..." : "Submit Lost Item"}
                </button>
            </form>
        </div>
    );
}
