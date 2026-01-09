"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/topbar";

export default function SettingsPage() {
  const [fullName, setFullName] = useState("Shivani Ponraj");
  const [email, setEmail] = useState("shivani@example.com");

  const handleSave = () => {
    alert("💾 Settings updated successfully!");
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <Topbar />

        {/* Page Content */}
        <main className="flex-1 p-8 bg-gray-50 space-y-8 overflow-auto">
          {/* Heading */}
          <h1 className="text-4xl font-bold text-purple-900">
            ⚙️ Settings – Insighta
          </h1>
          <p className="text-gray-700 max-w-3xl">
            Manage your personal information, account preferences, themes, and security settings.
          </p>

          {/* Profile Info */}
          <div className="bg-white p-6 rounded-2xl shadow-lg max-w-2xl">
            <h2 className="text-2xl font-semibold mb-4">📝 Personal Information</h2>

            <div className="mb-4">
              <label className="block mb-2 font-semibold">👤 Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-purple-300 focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">📧 Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-purple-300 focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-white p-6 rounded-2xl shadow-lg max-w-2xl">
            <h2 className="text-2xl font-semibold mb-4">➡️ Preferences</h2>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-purple-700" />
              Enable notifications 🔔
            </label>
            <label className="flex items-center gap-2 mt-2">
              <input type="checkbox" className="accent-purple-700" />
              Receive newsletters 📰
            </label>
          </div>

          {/* Theme */}
          <div className="bg-white p-6 rounded-2xl shadow-lg max-w-2xl">
            <h2 className="text-2xl font-semibold mb-4">🎨 Theme</h2>
            <div className="flex gap-4">
              <button className="px-4 py-2 rounded-xl bg-purple-700 text-white">💜 Purple</button>
              <button className="px-4 py-2 rounded-xl bg-gray-800 text-white">🌙 Dark</button>
              <button className="px-4 py-2 rounded-xl bg-yellow-400 text-black">☀️ Light</button>
            </div>
          </div>

          {/* Security */}
          <div className="bg-white p-6 rounded-2xl shadow-lg max-w-2xl">
            <h2 className="text-2xl font-semibold mb-4">🔒 Security</h2>
            <input
              type="password"
              placeholder="Enter new password 🔑"
              className="w-full px-4 py-3 rounded-xl border border-purple-300 focus:ring-2 focus:ring-purple-500 mb-4"
            />
            <button className="bg-red-500 text-white px-6 py-3 rounded-xl w-full">
              🔐 Update Password
            </button>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="bg-purple-700 text-white px-6 py-3 rounded-xl w-full max-w-2xl"
          >
            💾 Save Settings
          </button>
        </main>
      </div>
    </div>
  );
}
