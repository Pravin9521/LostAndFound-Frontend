import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function MyItems() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({});

    // Fetch user's items
    const fetchItems = async () => {
        try {
            const res = await api.get("/items/my");
            setItems(res.data);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    // Open edit modal
    const openEdit = (item) => {
        setEditingItem(item);
        setFormData({
            title: item.title,
            description: item.description,
            category: item.category,
            location: item.location,
        });
    };

    // Close modal
    const closeEdit = () => {
        setEditingItem(null);
        setFormData({});
    };

    // Handle input change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Save changes
    const saveChanges = async () => {
        try {
            await api.put(`/items/my/${editingItem.id}`, formData);
            setItems(items.map(item =>
                item.id === editingItem.id
                    ? { ...item, ...formData }
                    : item
            ));
            closeEdit();
        } catch {
            alert("Failed to update item");
        }
    };

    // Delete item
    const deleteItem = async (id) => {
        if (!window.confirm("Are you sure you want to delete this item?")) return;

        try {
            await api.delete(`/items/my/${id}`);
            setItems(items.filter(item => item.id !== id));
        } catch {
            alert("Failed to delete item");
        }
    };

    if (loading) return <p>Loading your items...</p>;

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold">My Items</h1>

            {items.length === 0 && (
                <p className="text-slate-500">
                    You have not reported any items yet.
                </p>
            )}

            <div className="space-y-3">
                {items.map(item => (
                    <div
                        key={item.id}
                        className="border rounded-lg p-4 flex justify-between items-center"
                    >
                        <div>
                            <h3 className="font-semibold">
                                {item.title}
                            </h3>
                            <p className="text-sm text-slate-500">
                                {item.type} • {item.location}
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                ${item.status === "OPEN" ? "bg-yellow-100 text-yellow-700" :
                                item.status === "MATCHED" ? "bg-green-100 text-green-700" :
                                    "bg-slate-200 text-slate-700"}`}>
                                {item.status}
                            </span>

                            {item.status === "OPEN" && (
                                <>
                                    <button
                                        onClick={() => openEdit(item)}
                                        className="text-xs px-3 py-1 border rounded hover:bg-slate-100"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteItem(item.id)}
                                        className="text-xs px-3 py-1 bg-red-600 text-white rounded"
                                    >
                                        Delete
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* EDIT MODAL */}
            {editingItem && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl w-full max-w-lg p-6 space-y-4">
                        <h2 className="text-xl font-semibold">
                            Edit Item
                        </h2>

                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                            placeholder="Title"
                        />

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                            placeholder="Description"
                        />

                        <input
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                            placeholder="Category"
                        />

                        <input
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                            placeholder="Location"
                        />

                        <div className="flex justify-end gap-3 pt-4">
                            <button
                                onClick={closeEdit}
                                className="px-4 py-2 border rounded"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={saveChanges}
                                className="px-4 py-2 bg-indigo-600 text-white rounded"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
