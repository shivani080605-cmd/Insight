"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/topbar";
import Button from "@/components/ui/button";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

// Default chart data
const DEFAULT_DATA = [
  { label: "Jan", amount: 1000 },
  { label: "Feb", amount: 1500 },
  { label: "Mar", amount: 2000 },
  { label: "Apr", amount: 2500 },
  { label: "May", amount: 3000 },
  { label: "Jun", amount: 3500 },
];

// Dynamic color palette for Pie chart
const PIE_COLORS = [
  "#D1D5DB", "#9CA3AF", "#6B7280", "#FBBF24", "#10B981", "#3B82F6",
  "#8B5CF6", "#EC4899", "#F87171", "#34D399", "#60A5FA", "#F59E0B"
];

const LINE_COLOR = "#4B5563";
const BAR_COLOR = "#6B7280";

export default function AnalyticsPage() {
  const [revenueData, setRevenueData] = useState(DEFAULT_DATA);
  const [salesData, setSalesData] = useState(DEFAULT_DATA);
  const [sessionsData, setSessionsData] = useState(DEFAULT_DATA);

  const [metric, setMetric] = useState("Revenue");
  const [amount, setAmount] = useState("");
  const [role, setRole] = useState("");

  // Dynamically add new metric
  const handleAddMetric = () => {
    const numAmount = Number(amount);
    if (!numAmount) return;

    const label = role || `New`;

    if (metric === "Revenue") {
      setRevenueData((prev) => [...prev, { label, amount: numAmount }]);
    } else if (metric === "Sales") {
      setSalesData((prev) => [...prev, { label, amount: numAmount }]);
    } else if (metric === "Sessions") {
      setSessionsData((prev) => [...prev, { label, amount: numAmount }]);
    }

    // Clear inputs
    setAmount("");
    setRole("");
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Right content */}
      <div className="flex-1 flex flex-col">
        <Topbar />

        <main className="p-8 space-y-8 flex-1">
          {/* Quotes / insights */}
          <div className="bg-white p-6 rounded-xl shadow text-gray-700">
            <p className="text-lg italic">
              "✏️Analytics isn't just numbers, it's insight into your business growth💻."
            </p>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-xl shadow flex flex-col items-center">
              <h3 className="text-sm font-medium text-gray-500">Revenue</h3>
              <p className="text-2xl font-bold">
                ${revenueData[revenueData.length - 1]?.amount || 0}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow flex flex-col items-center">
              <h3 className="text-sm font-medium text-gray-500">Sales</h3>
              <p className="text-2xl font-bold">
                {salesData[salesData.length - 1]?.amount || 0}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow flex flex-col items-center">
              <h3 className="text-sm font-medium text-gray-500">Sessions</h3>
              <p className="text-2xl font-bold">
                {sessionsData[sessionsData.length - 1]?.amount || 0}
              </p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Revenue LineChart */}
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-lg font-semibold mb-2">Revenue</h2>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="label" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip />
                    <Line type="monotone" dataKey="amount" stroke={LINE_COLOR} strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Sales BarChart */}
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-lg font-semibold mb-2">Sales</h2>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="label" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip />
                    <Bar dataKey="amount" fill={BAR_COLOR} radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Sessions PieChart */}
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-lg font-semibold mb-2">Sessions</h2>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sessionsData}
                      dataKey="amount"
                      nameKey="label"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label
                    >
                      {sessionsData.map((_, index) => (
                        <Cell
                          key={index}
                          fill={PIE_COLORS[index % PIE_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Legend />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Add Metric Form */}
          <div className="bg-white p-6 rounded-xl shadow flex flex-col md:flex-row gap-4 items-center">
            <select
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2"
            >
              <option value="Revenue">Revenue</option>
              <option value="Sales">Sales</option>
              <option value="Sessions">Sessions</option>
            </select>

            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 flex-1"
            />

            <input
              type="text"
              placeholder="Role / Label"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 flex-1"
            />

            <Button
              variant="primary"
              size="md"
              onClick={handleAddMetric}
              disabled={!amount || !metric}
            >
              Add Metric
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}