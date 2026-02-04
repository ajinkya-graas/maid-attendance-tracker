
import { useState } from "react";
import { UserPlus, Trash2, User } from "lucide-react";

export default function MaidManager({ maids, onAdd, onDelete }) {
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        onAdd(name.trim());
        setName("");
    };

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Add Staff</h2>
                <form onSubmit={handleSubmit} className="flex gap-2">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Name (e.g., Sheetal)"
                        className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                    <button
                        type="submit"
                        disabled={!name.trim()}
                        className="bg-primary text-primary-foreground p-3 rounded-xl hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100"
                    >
                        <UserPlus className="w-6 h-6" />
                    </button>
                </form>
            </div>

            <div className="space-y-3">
                <h2 className="text-lg font-semibold text-gray-800 px-1">Your Staff</h2>
                {!maids.length ? (
                    <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-gray-200">
                        <User className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                        <p className="text-gray-400">No staff members added yet.</p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-3">
                        {maids.map((maid) => (
                            <div
                                key={maid.id}
                                className="group flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-primary font-bold text-lg">
                                        {maid.name[0].toUpperCase()}
                                    </div>
                                    <span className="font-medium text-gray-700">{maid.name}</span>
                                </div>
                                <button
                                    onClick={() => onDelete(maid.id)}
                                    className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
