"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

interface Item {
  _id: string;
  title: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [role, setRole] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState("");

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : "";

  const fetchItems = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/items",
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

    if (!storedToken) {
      router.push("/login");
      return;
    }

    if (storedRole === "admin") {
      router.push("/admin");
      return;
    }

    if (storedRole !== "user") {
      router.push("/login");
      return;
    }

    setRole(storedRole);
    fetchItems();
  }, [router]);

  const handleAddOrUpdate = async () => {
    try {
      if (!title.trim()) return;

      if (editId) {
        await axios.put(
          `http://localhost:5000/api/items/${editId}`,
          { title },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        await axios.post(
          "http://localhost:5000/api/items",
          { title },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      setTitle("");
      setEditId("");
      fetchItems();
    } catch {
      console.log("Error saving item");
    }
  };

  const handleEdit = (item: Item) => {
    setTitle(item.title);
    setEditId(item._id);
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/items/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchItems();
    } catch {
      console.log("Delete failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/login");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold">User Dashboard</h1>
            <p className="text-gray-200 mt-2">
              Logged in as: {role}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 px-5 py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            Logout
          </button>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            My Tasks
          </h2>

          <div className="flex gap-4 mb-6">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task"
              className="flex-1 px-4 py-3 rounded-xl text-black bg-white outline-none"
            />

            <button
              onClick={handleAddOrUpdate}
              className="bg-yellow-400 text-black px-5 py-3 rounded-xl font-semibold"
            >
              {editId ? "Update" : "Add"}
            </button>
          </div>

          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item._id}
                className="bg-white/20 rounded-xl p-4 flex justify-between items-center"
              >
                <p>{item.title}</p>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-green-500 px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(item._id)
                    }
                    className="bg-red-500 px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {items.length === 0 && (
              <p className="text-center text-gray-200">
                No tasks available
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}