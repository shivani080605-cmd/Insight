"use client";

import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/topbar";
import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, onSnapshot, query, orderBy } from "firebase/firestore";
import { toast } from "react-hot-toast";

export default function UsersPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Viewer");
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, "users"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setUsers(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const handleSave = async () => {
    if (!name || !email || !role) {
      toast.error("⚠️ Please fill all fields!");
      return;
    }

    try {
      await addDoc(collection(db, "users"), {
        name,
        email,
        role,
        createdAt: new Date(),
      });
      toast.success("✅ Saved successfully!");
      setName("");
      setEmail("");
      setRole("Viewer");
    } catch {
      toast.error("❌ Error saving user!");
    }
  };

  const colors = ["bg-white", "bg-gray-50"];
  const roleEmoji: Record<string, string> = {
    Admin: "👑 Admin",
    Editor: "✏️ Editor",
    Viewer: "👀 Viewer",
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <Topbar />

        <main className="flex-1 p-6 bg-gray-100 overflow-auto">
          {/* Add User Form */}
          <div className="p-6 bg-white/70 rounded-2xl shadow-lg space-y-4 max-w-md mx-auto backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-gray-800">➕ Add User</h2>

            <input
              type="text"
              placeholder="👤 Name"
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="📧 Email"
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <select
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="Admin">👑 Admin</option>
              <option value="Editor">✏️ Editor</option>
              <option value="Viewer">👀 Viewer</option>
            </select>

            <button
              onClick={handleSave}
              className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold"
            >
              💾 Save
            </button>
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto rounded-xl shadow-lg max-w-4xl mx-auto mt-10">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-4 text-left">🆔 ID</th>
                  <th className="p-4 text-left">👤 Name</th>
                  <th className="p-4 text-left">🎭 Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr
                    key={user.id}
                    className={`${colors[index % colors.length]} hover:bg-gray-200 transition`}
                  >
                    <td className="p-4 font-mono text-sm">{user.id.slice(0, 6)}</td>
                    <td className="p-4 font-semibold">{user.name}</td>
                    <td className="p-4">{roleEmoji[user.role]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
