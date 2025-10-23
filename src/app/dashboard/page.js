// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { api, setAuthToken } from "@/lib/api";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
// } from "recharts";

// export default function Dashboard() {
//   const [user, setUser] = useState(null);
//   const [reports, setReports] = useState([]);
//   const [family, setFamily] = useState([]);
//   const [vitals, setVitals] = useState([]);
//   const [insights, setInsights] = useState([]);
//   const [selectedInsight, setSelectedInsight] = useState(null); // 🔥 For modal
//   const router = useRouter();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return router.push("/auth/login");
//     setAuthToken(token);
//     fetchDashboard();
//   }, []);

//   const fetchDashboard = async () => {
//     try {
//       const [userRes, reportRes, familyRes, vitalsRes, aiRes] = await Promise.all([
//         api.get("/users/me"),
//         api.get("/files/my"),
//         api.get("/family/my"),
//         api.get("/vitals/my"),
//         api.get("/ai/insights"),
//       ]);

//       setUser(userRes.data);
//       setReports(reportRes.data || []);
//       setFamily(familyRes.data || []);
//       setVitals(vitalsRes.data || []);
//       setInsights(aiRes.data || []);
//     } catch (err) {
//       console.error("Dashboard fetch error:", err);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 text-black p-6">
//       <h1 className="text-3xl font-bold mb-6">🏠 HealthMate Dashboard</h1>

//       {/* 👤 User Info */}
//       {user && (
//         <div className="bg-white shadow-md rounded-xl p-5 mb-6 border">
//           <h2 className="text-xl font-semibold mb-2">👤 Welcome, {user.name}</h2>
//           <p className="text-gray-600">{user.email}</p>
//         </div>
//       )}

//       {/* 📈 Vitals Chart */}
//       <section className="mb-10">
//         <h2 className="text-2xl font-semibold mb-3">📊 Health Trends</h2>
//         {vitals.length === 0 ? (
//           <p className="text-gray-500">No vitals recorded yet.</p>
//         ) : (
//           <div className="bg-white rounded-xl shadow p-4 border">
//             <ResponsiveContainer width="100%" height={300}>
//               <LineChart data={vitals}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="date" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line type="monotone" dataKey="bp" stroke="#ef4444" name="BP" />
//                 <Line type="monotone" dataKey="sugar" stroke="#22c55e" name="Sugar" />
//                 <Line type="monotone" dataKey="weight" stroke="#3b82f6" name="Weight" />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         )}
//       </section>

//       {/* 🧠 AI Insights */}
//       <section className="mb-10">
//         <h2 className="text-2xl font-semibold mb-3">🤖 AI Health Insights</h2>
//         {insights.length === 0 ? (
//           <p className="text-gray-500">No AI reports analyzed yet.</p>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//             {insights.map((i) => (
//               <div
//                 key={i._id}
//                 className="bg-white p-4 rounded-lg shadow border hover:shadow-lg transition"
//               >
//                 <h3 className="font-semibold text-lg mb-2">🧾 Report Summary</h3>
//                 <p className="text-sm text-gray-600 mb-3 line-clamp-3">
//                   {i.summaryEnglish?.slice(0, 120) || "No summary available"}...
//                 </p>
//                 <button
//                   onClick={() => setSelectedInsight(i)}
//                   className="mt-2 text-blue-600 hover:underline font-medium"
//                 >
//                   View Full Analysis →
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>

//       {/* 💬 Chatbot Shortcut */}
//       <div className="text-center mt-10">
//         <button
//           onClick={() => router.push("/chat")}
//           className="bg-green-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-green-700 shadow-md"
//         >
//           💬 Chat with HealthMate AI
//         </button>
//       </div>

//       {/* 🔍 Modal for Full Analysis */}
//       {selectedInsight && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
//           <div className="bg-white rounded-xl p-6 max-w-2xl w-full relative shadow-lg border">
//             <button
//               onClick={() => setSelectedInsight(null)}
//               className="absolute top-3 right-3 text-gray-500 hover:text-black"
//             >
//               ✖
//             </button>
//             <h2 className="text-xl font-semibold mb-3">🧠 Full AI Analysis</h2>
//             <div className="overflow-y-auto max-h-[60vh]">
//               <p className="mb-3">
//                 <strong>English Summary:</strong> {selectedInsight.summaryEnglish}
//               </p>
//               <p className="mb-3 text-green-700">
//                 <strong>Roman Urdu Summary:</strong> {selectedInsight.summaryRomanUrdu}
//               </p>
//               <div>
//                 <strong>Doctor Questions:</strong>
//                 <ul className="list-disc list-inside text-gray-700 mt-1">
//                   {selectedInsight.doctorQuestions?.map((q, idx) => (
//                     <li key={idx}>{q}</li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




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

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [reports, setReports] = useState([]);
  const [family, setFamily] = useState([]);
  const [vitals, setVitals] = useState([]);
  const [insights, setInsights] = useState([]);
  const router = useRouter();
  

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/auth/login");
    setAuthToken(token);
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const [userRes, reportRes, familyRes, vitalsRes, aiRes] = await Promise.all([
        api.get("/users/me"),
        api.get("/files/my"),
        api.get("/family/my"),
        api.get("/vitals/my"),
        api.get("/ai/insights"),
      ]);

      setUser(userRes.data);
      setReports(reportRes.data || []);
      setFamily(familyRes.data || []);
      setVitals(vitalsRes.data || []);
      setInsights(aiRes.data || []);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/auth/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-black p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">🏠 HealthMate Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      {/* User Info */}
      {user && (
        <div className="bg-white shadow-md rounded-xl p-5 mb-6 border">
          <h2 className="text-xl font-semibold mb-1">👋 Welcome, {user.name}</h2>
          <p className="text-gray-600">{user.email}</p>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <button
          onClick={() => router.push("/family")}
          className="bg-green-100 hover:bg-green-200 p-6 rounded-xl shadow-md border"
        >
          👨‍👩‍👧‍👦 <span className="font-semibold text-lg">Add Family Member</span>
        </button>
        <button
          onClick={() => router.push("/vitals")}
          className="bg-blue-100 hover:bg-blue-200 p-6 rounded-xl shadow-md border"
        >
          💓 <span className="font-semibold text-lg">Add Health Vitals</span>
        </button>
        <button
          onClick={() => router.push("/upload")}
          className="bg-yellow-100 hover:bg-yellow-200 p-6 rounded-xl shadow-md border"
        >
          📁 <span className="font-semibold text-lg">Upload Report</span>
        </button>
      </div>

      {/* Family Members */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">👨‍👩‍👧‍👦 Family Members</h2>
        {family.length === 0 ? (
          <p className="text-gray-500">No family members added yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {family.map((f) => (
              <div
                key={f._id}
                className="bg-white p-4 rounded-lg shadow border hover:shadow-lg"
              >
                <h3 className="font-semibold text-lg">{f.name}</h3>
                <p className="text-gray-600">Relation: {f.relation}</p>
                <p className="text-gray-600">Age: {f.age}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Reports */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">🧾 Uploaded Reports</h2>
        {reports.length === 0 ? (
          <p className="text-gray-500">No reports uploaded yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports.map((r) => (
              <div
                key={r._id}
                className="bg-white p-4 rounded-lg shadow border hover:shadow-lg"
              >
                <h3 className="font-semibold text-lg mb-1">{r.fileName}</h3>
                <p className="text-gray-600 text-sm mb-2">
                  {new Date(r.createdAt).toLocaleDateString()}
                </p>
                <a
                  href={r.fileUrl}
                  target="_blank"
                  className="text-blue-600 underline text-sm"
                >
                  View File
                </a>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Vitals Chart */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">📈 Health Trends</h2>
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

      {/* AI Insights */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">🤖 AI Insights</h2>
        {insights.length === 0 ? (
          <p className="text-gray-500">No AI analysis yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {insights.map((i) => (
              <div
                key={i._id}
                className="bg-white p-4 rounded-lg shadow border hover:shadow-lg transition"
              >
                <h3 className="font-semibold text-lg mb-2">🧠 {i.fileName}</h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-3">
                  {i.summaryEnglish?.slice(0, 120) || "No summary"}...
                </p>
                <p className="text-green-700 text-sm font-medium">
                  ⚕ {i.summaryRomanUrdu?.slice(0, 100)}...
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Chatbot Shortcut */}
      <div className="text-center mt-10">
        <button
          onClick={() => router.push("/chat")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-green-700 shadow-md"
        >
          💬 Chat with HealthMate AI
        </button>
      </div>
    </div>
  );
}
