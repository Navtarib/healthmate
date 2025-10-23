"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, setAuthToken } from "@/lib/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function VitalsPage() {
  const router = useRouter();
  const [vitals, setVitals] = useState([]);
  const [form, setForm] = useState({ bp: "", sugar: "", weight: "", notes: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/auth/login");
    setAuthToken(token);
    fetchVitals();
  }, []);

  const fetchVitals = async () => {
    try {
      const res = await api.get("/vitals/my");
      setVitals(res.data || []);
    } catch (err) {
      console.error("Error fetching vitals:", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await api.post("/vitals/add", form);
      setForm({ bp: "", sugar: "", weight: "", notes: "" });
      fetchVitals();
      alert("✅ Vital record added!");
    } catch (err) {
      console.error("Submit error:", err);
      alert("Failed to add vitals");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-black p-6">
      <h1 className="text-3xl font-bold mb-6">💓 Health Vitals</h1>

      {/* ➕ Add Vital Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-5 mb-8 border max-w-md"
      >
        <h2 className="text-xl font-semibold mb-4">Add New Vitals</h2>
        <input
          type="text"
          name="bp"
          placeholder="Blood Pressure (e.g., 120/80)"
          value={form.bp}
          onChange={handleChange}
          className="w-full border p-2 mb-3 rounded"
        />
        <input
          type="number"
          name="sugar"
          placeholder="Sugar (mg/dL)"
          value={form.sugar}
          onChange={handleChange}
          className="w-full border p-2 mb-3 rounded"
        />
        <input
          type="number"
          name="weight"
          placeholder="Weight (kg)"
          value={form.weight}
          onChange={handleChange}
          className="w-full border p-2 mb-3 rounded"
        />
        <textarea
          name="notes"
          placeholder="Notes (optional)"
          value={form.notes}
          onChange={handleChange}
          className="w-full border p-2 mb-4 rounded resize-none"
        />
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded text-white font-medium shadow-md ${
            loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? "Saving..." : "Save Vitals"}
        </button>
      </form>

      {/* 📊 Vitals Chart */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">📈 Vitals Trend</h2>
        {vitals.length === 0 ? (
          <p className="text-gray-500">No vitals recorded yet.</p>
        ) : (
          <div className="bg-white rounded-xl shadow p-4 border">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={vitals}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="bp" stroke="#ef4444" name="BP" />
                <Line type="monotone" dataKey="sugar" stroke="#22c55e" name="Sugar" />
                <Line type="monotone" dataKey="weight" stroke="#3b82f6" name="Weight" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      {/* Back to Dashboard */}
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
