"use client";

import { useState, useEffect, useRef } from "react";
import { api, setAuthToken } from "@/lib/api";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const [convoId, setConvoId] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setAuthToken(token);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    const userMsg = { role: "user", text: message };
    setChat((prev) => [...prev, userMsg]);
    setMessage("");
    setLoading(true);

    try {
      const res = await api.post("/convo/chat", { message, convoId });
      const aiMsg = { role: "assistant", text: res.data.reply };
      setChat((prev) => [...prev, aiMsg]);
      if (!convoId) setConvoId(res.data.convoId);
    } catch (err) {
      console.error(err);
      alert("Chat failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center">
      <h1 className="text-2xl font-bold text-black my-4">HealthMate AI Chatbot</h1>

      <div className="w-full max-w-2xl bg-white shadow-md rounded-lg p-4 flex flex-col space-y-3 overflow-y-auto h-[70vh] border">
        {chat.length === 0 && (
          <p className="text-gray-500 text-center mt-20">
            Start chatting with HealthMate AI 🤖
          </p>
        )}

        {chat.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`p-3 rounded-lg max-w-xs ${
                msg.role === "user"
                  ? "bg-green-600 text-white"
                  : "bg-gray-200 text-black"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSend}
        className="flex w-full max-w-2xl mt-4 border rounded-lg overflow-hidden"
      >
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-grow p-3 text-black outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className={`px-6 py-3 ${
            loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
          } text-white`}
        >
          {loading ? "Thinking..." : "Send"}
        </button>
      </form>
    </div>
  );
}
