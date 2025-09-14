"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/services/api";  

export default function Login() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState(""); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(formData);
      setMessage("Login successful!");
      console.log("User data:", res.data);
      
      // Store user data in localStorage
      localStorage.setItem("user", JSON.stringify(res.data.user));
      
      router.push("/");
    } catch (error) {
      setMessage("Invalid email or password.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdf9ec]">
      <div className="bg-[#fefaf3] border rounded-md shadow-lg w-80">
        
        {/* top bar */}
        <div className="flex items-center justify-between px-3 py-1 bg-gradient-to-r from-orange-200 to-orange-100 rounded-t-md border-b">
          <span className="text-sm text-amber-900">Login</span>
          <div className="flex space-x-1">
            <span className="w-2 h-2 bg-red-400 rounded-full"></span>
            <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
          </div>
        </div>

        {/* form section */}
        <form onSubmit={handleSubmit} className="p-6">
          <h2 className="text-xl font-bold text-center mb-6 text-amber-900">Login</h2>

          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-amber-900 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:text-amber-900 "
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-amber-900 mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:text-amber-900"
              required
            />
          </div>

          {/* action buttons */}
          <div className="flex justify-between">
            <button type="submit" className="px-4 py-2 bg-orange-300 hover:bg-orange-400 text-white font-medium rounded-md text-sm transition">
              Login
            </button>
            <button
              type="button"
              onClick={() => router.push("/signup")}
              className="px-4 py-2 bg-teal-400 hover:bg-teal-500 text-white font-medium rounded-md text-sm transition"
            >
              Register
            </button>
          </div>

          {message && <p className="mt-3 text-center text-amber-900">{message}</p>}
        </form>
      </div>
    </div>
  );
}
