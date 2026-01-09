"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Topbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const pathname = usePathname();

  const userInfo = {
    name: "Shivani Ponraj",
    email: "shivani@example.com",
    role: "Admin",
    status: "Active",
  };

  let welcomeText = "Welcome to Insighta";
  if (pathname === "/users") welcomeText = "Welcome to Users Page 👥";
  else if (pathname === "/analytics") welcomeText = "Welcome to Analytics Page 📊";

  return (
    <header
      className={`flex items-center justify-between px-6 py-4 border-b
      ${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-800"}`}
    >
      {/* Welcome text with NYCC font */}
      <h1 className="text-xl font-[NYCC] font-bold">{welcomeText}</h1>

      <div className="flex items-center gap-4 relative">
        {/* Dark / Light Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded-md bg-yellow-400 text-black hover:bg-yellow-500 transition"
        >
          {darkMode ? "🌙 Dark" : "☀️ Light"}
        </button>

        {/* Profile dropdown */}
        <div className="relative">
          <div
            onClick={() => setShowProfile(!showProfile)}
            className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-yellow-400 transition"
          >
            👤
          </div>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-52 bg-white text-gray-800 shadow-lg rounded-lg border border-gray-200 p-4 z-50">
              <p className="font-semibold mb-1">
                Name: <span className="font-normal">{userInfo.name}</span>
              </p>
              <p className="font-semibold mb-1">
                Email: <span className="font-normal">{userInfo.email}</span>
              </p>
              <p className="font-semibold mb-1">
                Role: <span className="font-normal">{userInfo.role}</span>
              </p>
              <p className="font-semibold">
                Status: <span className="font-normal">{userInfo.status}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
