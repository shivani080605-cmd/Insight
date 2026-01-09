// app/(dashboard)/dashboard.tsx
"use client";

import React from "react";

interface Stat {
  name: string;
  value: number | string;
  emoji: string;
}

interface Activity {
  text: string;
  emoji: string;
}

const stats: Stat[] = [
  { name: "Total Users", value: 1200, emoji: "👥" },
  { name: "Orders", value: 350, emoji: "🛒" },
  { name: "Revenue", value: "$12,500", emoji: "💰" },
];

const activities: Activity[] = [
  { text: "New user registered", emoji: "🎉" },
  { text: "Order placed successfully", emoji: "✅" },
  { text: "Payment completed", emoji: "💳" },
  { text: "User logged in", emoji: "🔑" },
];

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-10 max-w-6xl mx-auto">
      {/* Welcome Section */}
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-teal-900 mb-4">
          🏢 Welcome to Insighta!
        </h1>
        <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto">
          Insighta is your all-in-one analytics and user management platform. Track your users, orders, and revenue effortlessly. Stay on top of your business with real-time insights and detailed reports. Collaborate seamlessly with your team, customize dashboards to monitor key metrics, identify trends quickly, and make informed decisions to optimize growth. Empower your organization to respond to user activity instantly, ensuring efficiency, productivity, and maximum success across all operations.
        </p>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white p-6 rounded-3xl shadow-lg flex flex-col items-center justify-center transform transition duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="text-5xl mb-3">{stat.emoji}</div>
            <h2 className="text-3xl font-bold">{stat.value}</h2>
            <p className="text-gray-500 mt-1">{stat.name}</p>
          </div>
        ))}
      </section>

      {/* Recent Activities */}
      <section>
        <h2 className="text-2xl md:text-3xl font-semibold text-teal-800 mb-6">
          🔔 Recent Activities
        </h2>
        <ul className="space-y-4 max-h-96 overflow-y-auto pr-2">
          {activities.map((act, index) => (
            <li
              key={index}
              className="bg-white p-5 rounded-2xl shadow-sm flex items-center gap-4 transition transform hover:translate-x-2 hover:shadow-md"
            >
              <span className="text-3xl">{act.emoji}</span>
              <span className="text-gray-700 text-lg md:text-xl">{act.text}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
