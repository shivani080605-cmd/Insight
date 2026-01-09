"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type SessionData = {
  label: string; // e.g., Desktop, Mobile, Tablet
  value: number;
};

interface SessionPieChartProps {
  data?: SessionData[];
}

// Updated color palette
const COLORS = ["#14B8A6", "#F97316", "#EC4899", "#3B82F6", "#10B981"];

export default function SessionPieChart({ data }: SessionPieChartProps) {
  const defaultData: SessionData[] = [
    { label: "Desktop", value: 400 },
    { label: "Mobile", value: 300 },
    { label: "Tablet", value: 200 },
    { label: "Other", value: 100 },
  ];

  const chartData = data && data.length > 0 ? data : defaultData;

  return (
    <div className="w-full bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-teal-600">
        Session Distribution
      </h2>
      <div className="w-full h-96 md:h-128">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy="50%"
              outerRadius={120} // slightly bigger
              label
              isAnimationActive={true}
              animationDuration={1500}
              animationEasing="ease-out"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value?: number) =>
                value !== undefined ? `${value.toLocaleString()} sessions` : ""
              }
              contentStyle={{ backgroundColor: "#F9FAFB", borderRadius: "12px" }}
              itemStyle={{ color: "#4B5563", fontWeight: "500" }}
            />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
