"use client";
import { useState } from "react";
import { api, setAuthToken } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function UploadPage(){
  const [file, setFile] = useState(null);
  const router = useRouter();
  const handleSubmit = async e => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if(!token) return router.push("/auth");
    setAuthToken(token);
    const fd = new FormData();
    fd.append("file", file);
    const uploaded = await api.post("/files/upload", fd, { headers: { "Content-Type": "multipart/form-data" } });
    // call AI analyze automatically (optional)
    await api.post("/ai/analyze", { fileUrl: uploaded.data.fileUrl, fileId: uploaded.data._id });
    router.push("/dashboard");
  };
  return (
    <div className="min-h-screen flex items-center justify-center text-black">
      <form onSubmit={handleSubmit} className="bg-white p-6 border">
        <input type="file" onChange={e=>setFile(e.target.files?.[0] || null)} />
        <button className="bg-green-600 text-white px-4 py-2 mt-3">Upload & Analyze</button>
      </form>
    </div>
  );
}
