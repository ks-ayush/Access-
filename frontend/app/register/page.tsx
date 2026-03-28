"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    role: "user",
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRegister = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      setMessage(response.data.message);

      setFormData({
        role: "user",
        name: "",
        email: "",
        password: "",
      });

      setTimeout(() => {
        router.push("/login");
      }, 1000);
    } catch (error: any) {
      setMessage(
        error.response?.data?.message ||
          "Registration failed ❌"
      );
    }
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-green-600 via-emerald-600 to-teal-700 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 text-white">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">
            Create Account ✨
          </h1>
          <p className="text-gray-200">
            Register to get started
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl text-black bg-white border outline-none"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <input
            type="text"
            name="name"
            placeholder="Enter name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 outline-none"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 outline-none"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 outline-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-yellow-400 text-black font-semibold py-3 rounded-xl hover:scale-105 transition"
          >
            Register
          </button>
        </form>

        {message && <p className="mt-4 text-center">{message}</p>}

        <p className="mt-6 text-center">
          Already have an account?{" "}
          <Link href="/login" className="text-yellow-300">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}