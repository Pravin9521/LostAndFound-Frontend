import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminItems() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({});

    // Fetch items
    const fetchItems = async () => {
        try {
            const res = await api.get("/admin/items");
            setItems(res.data);
        } catch {
            setError("Failed to load items");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    // Open edit modal (status only)
    const openEditModal = (item) => {
        setEditingItem(item);
        setFormData({ status: item.status });
    };

    // Close modal
    const closeModal = () => {
        setEditingItem(null);
        setFormData({});
    };

    // Handle status change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Save status change
    const saveChanges = async () => {
        try {
            await api.put(
                `/admin/items/${editingItem.id}/status`,
                null,
                { params: { status: formData.status } }
            );

            setItems(items.map(item =>
                item.id === editingItem.id
                    ? { ...item, status: formData.status }
                    : item
            ));

            closeModal();
        } catch {
            alert("Failed to update item status");
        }
    };

    if (loading) return <p>Loading items...</p>;
    if (error) return <p className="text-red-600">{error}</p>;

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Manage Items</h1>

            {/* Table */}
            <div className="overflow-x-auto bg-white rounded-xl shadow">
                <table className="w-full text-sm">
                    <thead className="bg-slate-100">
                    <tr>
                        <th className="p-3">Title</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Location</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {items.map(item => (
                        <tr key={item.id} className="border-t">
                            <td className="p-3">{item.title}</td>
                            <td className="p-3">{item.type}</td>
                            <td className="p-3">{item.category}</td>
                            <td className="p-3">{item.location}</td>
                            <td className="p-3">{item.status}</td>
                            <td className="p-3">
                                <button
                                    onClick={() => openEditModal(item)}
                                    className="px-3 py-1 bg-blue-600 text-white rounded text-xs"
                                >
                                    Edit
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {/* EDIT MODAL */}
            {editingItem && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl w-full max-w-lg p-6 space-y-4">
                        <h2 className="text-xl font-semibold">
                            Item Details (Read Only)
                        </h2>

                        <input
                            value={editingItem.title}
                            disabled
                            className="w-full border px-3 py-2 rounded bg-gray-100 text-gray-600"
                        />

                        <textarea
                            value={editingItem.description}
                            disabled
                            className="w-full border px-3 py-2 rounded bg-gray-100 text-gray-600"
                        />

                        <input
                            value={editingItem.category}
                            disabled
                            className="w-full border px-3 py-2 rounded bg-gray-100 text-gray-600"
                        />

                        <input
                            value={editingItem.location}
                            disabled
                            className="w-full border px-3 py-2 rounded bg-gray-100 text-gray-600"
                        />

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                        >
                            <option value="OPEN">OPEN</option>
                            <option value="MATCHED">MATCHED</option>
                            <option value="CLOSED">CLOSED</option>
                            <option value="DELETED">DELETED</option>
                        </select>

                        <div className="flex justify-end gap-3 pt-4">
                            <button
                                onClick={closeModal}
                                className="px-4 py-2 border rounded"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={saveChanges}
                                className="px-4 py-2 bg-indigo-600 text-white rounded"
                            >
                                Update Status
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
