"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api, setAuthToken } from "@/lib/api";

export default function ReportDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [report, setReport] = useState(null);
  const [aiInsight, setAiInsight] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/auth/login");
    setAuthToken(token);
    fetchReport();
  }, [id]);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/files/${id}`);
      setReport(res.data);

      const aiRes = await api.get("/ai/insights");
      const matched = aiRes.data.find((ins) => ins.fileId === id);
      setAiInsight(matched || null);
    } catch (err) {
      console.error("Error fetching report:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    try {
      setAnalyzing(true);
      const res = await api.post("/ai/analyze", {
        fileUrl: report.fileUrl,
        fileId: id,
      });
      setAiInsight(res.data.aiInsight);
      alert("✅ Report analyzed successfully!");
    } catch (err) {
      console.error("Analyze error:", err);
      alert("AI analysis failed!");
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) return <p className="p-6 text-gray-500">Loading report...</p>;
  if (!report) return <p className="p-6 text-red-600">Report not found</p>;

  return (
    <div className="min-h-screen bg-gray-50 text-black p-6">
      <h1 className="text-3xl font-bold mb-6">🧾 Report Details</h1>

      {/* Report Card */}
      <div className="bg-white rounded-xl shadow p-6 border mb-8">
        <h2 className="text-xl font-semibold mb-2">{report.fileName}</h2>
        <p className="text-gray-600 mb-4">
          Uploaded on: {new Date(report.createdAt).toLocaleString()}
        </p>
        <a
          href={report.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          View Original Report
        </a>
      </div>

      {/* AI Insights */}
      {aiInsight ? (
        <div className="bg-white rounded-xl shadow p-6 border">
          <h2 className="text-2xl font-semibold mb-4">🤖 AI Analysis Result</h2>
          <div className="space-y-3">
            <p>
              <strong>🧠 English Summary:</strong> {aiInsight.summaryEnglish}
            </p>
            <p className="text-green-700">
              <strong>⚕ Roman Urdu Summary:</strong> {aiInsight.summaryRomanUrdu}
            </p>
            <div>
              <strong>👩‍⚕️ Doctor Questions:</strong>
              <ul className="list-disc list-inside text-gray-700 mt-1">
                {aiInsight.doctorQuestions?.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-6 border rounded-xl text-center shadow">
          <p className="text-gray-600 mb-4">
            This report hasn’t been analyzed yet.
          </p>
          <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className={`px-6 py-3 rounded-lg text-white font-medium shadow-md ${
              analyzing ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {analyzing ? "Analyzing..." : "Analyze with AI 🤖"}
          </button>
        </div>
      )}

      {/* Back */}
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
