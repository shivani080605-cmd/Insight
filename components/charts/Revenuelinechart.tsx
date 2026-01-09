"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type RevenueData = {
  day: string;
  amount: number;
};

interface RevenueLineChartProps {
  data?: RevenueData[];
}

export default function RevenueLineChart({ data }: RevenueLineChartProps) {
  const defaultData: RevenueData[] = [
    { day: "Monday", amount: 1200 },
    { day: "Tuesday", amount: 1500 },
    { day: "Wednesday", amount: 1800 },
    { day: "Thursday", amount: 2000 },
    { day: "Friday", amount: 1700 },
    { day: "Saturday", amount: 2200 },
    { day: "Sunday", amount: 1900 },
  ];

  const chartData = data && data.length > 0 ? data : defaultData;

  return (
    <div className="w-full bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-teal-600">
        Revenue (Weekly)
      </h2>
      <div className="w-full h-96 md:h-128">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="day" stroke="#6B7280" tick={{ fontSize: 14 }} />
            <YAxis
              stroke="#6B7280"
              tick={{ fontSize: 14 }}
              tickFormatter={(value) => `$${value.toLocaleString()}`}
            />
            <Tooltip
              formatter={(value?: number) =>
                value !== undefined ? `$${value.toLocaleString()}` : ""
              }
              contentStyle={{ backgroundColor: "#F9FAFB", borderRadius: "12px" }}
              itemStyle={{ color: "#4B5563", fontWeight: "500" }}
            />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#14B8A6"
              strokeWidth={4}
              dot={{ r: 6, stroke: "#14B8A6", strokeWidth: 2 }}
              activeDot={{ r: 10 }}
              isAnimationActive={true}
              animationDuration={1500}
              animationEasing="ease-out"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
