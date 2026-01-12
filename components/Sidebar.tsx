// components/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", icon: "🏠", path: "/" },
    { name: "Users", icon: "👥", path: "/users" },
    // { name: "Members", icon: "🔔", path: "/members" }, // Removed
    { name: "Invite", icon: "📩", path: "/invite" },
    { name: "Analytics", icon: "📊", path: "/analytics" },
    { name: "Settings", icon: "⚙️", path: "/settings" },
  ];

  return (
    <aside className="group h-screen bg-white shadow-lg text-black flex flex-col w-16 hover:w-56 transition-all duration-300">
      {/* Logo / Top */}
      <div className="flex items-center gap-3 px-4 h-20 border-b border-gray-300/30">
        <span className="text-2xl">🏢</span>
        <span className="text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Insighta
        </span>
      </div>

      {/* Menu Items */}
      <nav className="flex flex-col gap-2 px-2 mt-2">
        {menuItems.map((item) => {
          const active = pathname === item.path;
          return (
            <Link
              key={item.name}
              href={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 hover:bg-gray-100 ${
                active ? "bg-gray-200 font-semibold shadow" : ""
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Push footer & logout to bottom */}
      <div className="mt-auto flex flex-col gap-2 px-2 mb-4">
        {/* Separator line above logout */}
        <div className="border-t border-gray-300/40 my-2"></div>

        {/* Logout Button */}
        <Link
          href="/logout"
          className="flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 hover:bg-red-100 text-red-600"
        >
          <span className="text-2xl">🔓</span>
          <span className="text-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
            Logout
          </span>
        </Link>

        {/* Footer */}
        <div className="px-4 text-center text-sm text-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          © 2026 Insighta
        </div>
        <div className="px-4 text-center text-xs text-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          All rights reserved
        </div>
      </div>
    </aside>
  );
}
