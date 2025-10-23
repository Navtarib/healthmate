"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white text-black">
      {/* 🩺 Hero Section */}
      <section className="flex flex-col items-center text-center py-20 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl sm:text-6xl font-extrabold mb-4 text-green-700"
        >
          HealthMate 💚
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg sm:text-xl text-gray-700 max-w-2xl mb-8"
        >
          Your <span className="text-green-600 font-semibold">Smart Health Assistant</span> —  
          track your vitals, analyze reports with AI, and keep your family’s health in one place.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex gap-4"
        >
          <button
            onClick={() => router.push("/auth/signup")}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-lg font-medium shadow-md"
          >
            🚀 Get Started
          </button>
          <button
            onClick={() => router.push("/auth/login")}
            className="border border-green-600 text-green-700 hover:bg-green-100 px-6 py-3 rounded-lg text-lg font-medium"
          >
            🔑 Login
          </button>
        </motion.div>
      </section>

      {/* 🌟 Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10 text-green-700">Why Choose HealthMate?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "💉",
                title: "Track Your Health",
                desc: "Record BP, sugar, and weight data and visualize trends in interactive charts.",
              },
              {
                icon: "🤖",
                title: "AI Report Analysis",
                desc: "Upload your medical reports — our AI chatbot summarizes key health insights instantly.",
              },
              {
                icon: "👨‍👩‍👧‍👦",
                title: "Family Health",
                desc: "Monitor vitals and reports of all family members from one dashboard.",
              },
              {
                icon: "💬",
                title: "Smart Health Chatbot",
                desc: "Ask health-related questions anytime — powered by Google Gemini AI.",
              },
              {
                icon: "📈",
                title: "Personalized Insights",
                desc: "Get AI-generated summaries and doctor’s questions for better understanding.",
              },
              {
                icon: "🔒",
                title: "Secure & Private",
                desc: "Your health data stays encrypted and protected — your privacy matters.",
              },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-green-50 border border-green-100 rounded-2xl shadow-sm p-6 hover:shadow-lg transition"
              >
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="text-xl font-semibold text-green-700 mb-2">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 🧠 CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-6"
        >
          Start Your Health Journey Today 💪
        </motion.h2>
        <p className="max-w-2xl mx-auto mb-8 text-lg text-green-100">
          Join thousands using HealthMate to manage their wellness smartly and securely.
        </p>
        <button
          onClick={() => router.push("/auth/signup")}
          className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-green-100"
        >
          Sign Up for Free →
        </button>
      </section>

      {/* ⚙️ Footer */}
      <footer className="py-8 text-center text-gray-600 text-sm border-t mt-10">
        © {new Date().getFullYear()} HealthMate — Sehat ka Smart Dost 💚
      </footer>
    </main>
  );
}
