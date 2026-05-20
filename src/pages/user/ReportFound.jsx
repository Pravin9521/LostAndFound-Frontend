import { useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function ReportFound() {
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
            await api.post("/items/found", {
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
                <h1 className="text-2xl font-bold">Report Found Item</h1>
                <p className="text-slate-500">
                    Help return a found item to its owner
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
                        placeholder="e.g. Silver Watch"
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
                        placeholder="Details to identify the item..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Found Location
                        </label>
                        <input
                            required
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="Where you found it"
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
                            placeholder="Electronics, Accessories..."
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />
                    </div>
                </div>

                <button
                    disabled={loading}
                    className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2 rounded-lg font-semibold disabled:opacity-50"
                >
                    {loading ? "Submitting..." : "Submit Found Item"}
                </button>
            </form>
        </div>
    );
}
