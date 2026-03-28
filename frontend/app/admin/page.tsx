"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

interface Item {
  _id: string;
  title: string;
}

export default function AdminPage() {
  const router = useRouter();
  const [role, setRole] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [items, setItems] = useState<Item[]>([]);

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : "";

  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/admin/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(response.data);
    } catch {
      console.log("Error fetching users");
    }
  };

  const fetchItems = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/admin/items",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setItems(response.data);
    } catch {
      console.log("Error fetching items");
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");

    if (!storedToken || storedRole !== "admin") {
      router.push("/login");
      return;
    }

    setRole(storedRole);
    fetchUsers();
    fetchItems();
  }, [router]);

  const deleteUser = async (id: string) => {
    await axios.delete(
      `http://localhost:5000/api/admin/users/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchUsers();
  };

  const deleteTask = async (id: string) => {
    await axios.delete(
      `http://localhost:5000/api/admin/items/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchItems();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/login");
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-red-200 via-rose-300 to-pink-400 text-black p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold">
              Admin Dashboard
            </h1>
            <p className="text-gray-500 mt-2">
              Logged in as: {role}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-black/30 px-5 py-3 rounded-xl font-semibold"
          >
            Logout
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl">
            <h2 className="text-2xl font-semibold mb-5">
              Manage Users
            </h2>

            <div className="space-y-4">
              {users.map((user) => (
                <div
                  key={user._id}
                  className="bg-white/20 rounded-xl p-4 flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold">
                      {user.name}
                    </p>
                    <p className="text-sm">
                      {user.email}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      deleteUser(user._id)
                    }
                    className="bg-red-500 px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl">
            <h2 className="text-2xl font-semibold mb-5">
              Manage Tasks
            </h2>

            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item._id}
                  className="bg-white/20 rounded-xl p-4 flex justify-between items-center"
                >
                  <p>{item.title}</p>

                  <button
                    onClick={() =>
                      deleteTask(item._id)
                    }
                    className="bg-red-500 px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}