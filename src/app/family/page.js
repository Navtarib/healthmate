"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, setAuthToken } from "@/lib/api";

export default function FamilyPage() {
  const [family, setFamily] = useState([]);
  const [newMember, setNewMember] = useState({ name: "", relation: "", age: "" });
  const [editMember, setEditMember] = useState(null); // 🔥 For editing modal
  const router = useRouter();
  

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/auth/login");
    setAuthToken(token);
    fetchFamily();
  }, []);

  const fetchFamily = async () => {
    try {
      const res = await api.get("/family/my");
      setFamily(res.data || []);
    } catch (err) {
      console.error("Error fetching family:", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newMember.name || !newMember.relation) return alert("All fields required");
    try {
      await api.post("/family/add", newMember);
      setNewMember({ name: "", relation: "", age: "" });
      fetchFamily();
    } catch (err) {
      console.error("Error adding member:", err);
      alert("Failed to add member");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Remove this family member?")) return;
    try {
      await api.delete(`/family/${id}`);
      setFamily(family.filter((f) => f._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/family/update/${editMember._id}`, editMember);
      setEditMember(null);
      fetchFamily();
    } catch (err) {
      console.error("Update failed:", err);
      alert("Could not update member");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-black p-6">
      <h1 className="text-3xl font-bold mb-6">👨‍👩‍👧‍👦 Family Members</h1>

      {/* ➕ Add Member */}
      <form
        onSubmit={handleAdd}
        className="bg-white shadow-md rounded-xl p-5 mb-8 border max-w-md"
      >
        <h2 className="text-xl font-semibold mb-4">Add Family Member</h2>
        <input
          type="text"
          placeholder="Name"
          value={newMember.name}
          onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
          className="w-full border p-2 mb-3 rounded"
        />
        <input
          type="text"
          placeholder="Relation (e.g. Father, Sister)"
          value={newMember.relation}
          onChange={(e) => setNewMember({ ...newMember, relation: e.target.value })}
          className="w-full border p-2 mb-3 rounded"
        />
        <input
          type="number"
          placeholder="Age"
          value={newMember.age}
          onChange={(e) => setNewMember({ ...newMember, age: e.target.value })}
          className="w-full border p-2 mb-4 rounded"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
        >
          Add Member
        </button>
      </form>

      {/* 📋 Family List */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">Your Family</h2>
        {family.length === 0 ? (
          <p className="text-gray-500">No family members added yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {family.map((f) => (
              <div
                key={f._id}
                className="bg-white p-4 rounded-lg shadow border hover:shadow-lg transition"
              >
                <h3 className="font-semibold text-lg mb-1">{f.name}</h3>
                <p className="text-gray-600">Relation: {f.relation}</p>
                <p className="text-gray-600 mb-3">Age: {f.age}</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setEditMember(f)}
                    className="text-blue-600 hover:underline text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(f._id)}
                    className="text-red-600 hover:underline text-sm font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 🔄 Edit Modal */}
      {editMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full relative shadow-lg border">
            <button
              onClick={() => setEditMember(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✖
            </button>
            <h2 className="text-xl font-semibold mb-4">Edit Family Member</h2>
            <form onSubmit={handleUpdate}>
              <input
                type="text"
                placeholder="Name"
                value={editMember.name}
                onChange={(e) =>
                  setEditMember({ ...editMember, name: e.target.value })
                }
                className="w-full border p-2 mb-3 rounded"
              />
              <input
                type="text"
                placeholder="Relation"
                value={editMember.relation}
                onChange={(e) =>
                  setEditMember({ ...editMember, relation: e.target.value })
                }
                className="w-full border p-2 mb-3 rounded"
              />
              <input
                type="number"
                placeholder="Age"
                value={editMember.age}
                onChange={(e) =>
                  setEditMember({ ...editMember, age: e.target.value })
                }
                className="w-full border p-2 mb-4 rounded"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
              >
                Update Member
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ⬅ Back Button */}
      <div className="text-center mt-10">
        <button
          onClick={() => router.push("/dashboard")}
          className="bg-gray-700 text-white px-6 py-2 rounded hover:bg-gray-800"
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}
