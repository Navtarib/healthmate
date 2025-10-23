// "use client";
// import { useState } from "react";
// import { api, setAuthToken } from "@/lib/api";
// import { useRouter } from "next/navigation";

// export default function AuthPage(){
//   const [isLogin, setIsLogin] = useState(true);
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const router = useRouter();
//   const handleChange = e => setForm({...form, [e.target.name]: e.target.value});
//   const handleSubmit = async e => {
//     e.preventDefault();
//     try{
//       const route = isLogin ? "/auth/login" : "/auth/signup";
//       const res = await api.post(route, form);
//       localStorage.setItem("token", res.data.token);
//       setAuthToken(res.data.token);
//       router.push("/dashboard");
//     } catch(e) { alert("Auth failed"); }
//   };
//   return (
//     <div className="min-h-screen flex items-center justify-center">
//       <form onSubmit={handleSubmit} className="p-6 border rounded bg-white text-black">
//         <h1 className="text-2xl mb-4">HealthMate</h1>
//         {/* inputs */}
//       </form>
//     </div>
//   );
// }
