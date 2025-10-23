'use client';
import "./globals.css";
import { Inter } from "next/font/google";
import { useRouter } from "next/navigation";

const inter = Inter({ subsets: ["latin"] });

 const metadata = {
  title: "HealthMate – Sehat ka Smart Dost",
  description: "AI powered health assistant to analyze reports, track vitals and family health.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        {children}
        <FloatingChatButton />
      </body>
    </html>
  );
}

// ✅ Floating Chat Button Component
function FloatingChatButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/chat")}
      className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-full shadow-lg flex items-center gap-2 text-sm sm:text-base transition"
    >
      💬 Chat with HealthMate AI
    </button>
  );
}
