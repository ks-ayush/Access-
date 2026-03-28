"use client";
import Image from "next/image";
import Link from "next/link";
import { useState,useEffect, use } from "react";
export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      {isLoggedIn && (
        <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-2xl text-center">
          <h1 className="text-5xl text-black font-bold mb-4">Welcome to AuthApp</h1>
          <p className="text-gray-600 mb-8">
            A simple authentication system with role-based access control
          </p>
        </div>
      )}
      {!isLoggedIn && (
        <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-2xl text-center">
          <h1 className="text-5xl text-black font-bold mb-4">Welcome to AuthApp</h1>
          <p className="text-gray-600 mb-8">
            Please login or register to access your dashboard
          </p>
          <div className="space-x-4">
            <Link
              href="/login"
              className="bg-blue-500 text-white px-5 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-green-500 text-white px-5 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </main>
  );
} 
    