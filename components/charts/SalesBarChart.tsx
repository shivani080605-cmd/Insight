"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type SalesData = {
  label: string;
  amount: number;
};

interface SalesBarChartProps {
  data?: SalesData[];
}

export default function SalesBarChart({ data }: SalesBarChartProps) {
  const defaultData: SalesData[] = [
    { label: "Product A", amount: 20 },
    { label: "Product B", amount: 35 },
    { label: "Product C", amount: 28 },
    { label: "Product D", amount: 40 },
    { label: "Product E", amount: 32 },
    { label: "Product F", amount: 45 },
    { label: "Product G", amount: 38 },
  ];

  const chartData = data && data.length > 0 ? data : defaultData;

  return (
    <div className="w-full bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-orange-600">
        Sales Overview
      </h2>
      <div className="w-full h-96 md:h-128">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="label" stroke="#6B7280" tick={{ fontSize: 14 }} />
            <YAxis
              stroke="#6B7280"
              tick={{ fontSize: 14 }}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip
              formatter={(value?: number) =>
                value !== undefined ? `${value.toLocaleString()} units` : ""
              }
              contentStyle={{ backgroundColor: "#F9FAFB", borderRadius: "12px" }}
              itemStyle={{ color: "#4B5563", fontWeight: "500" }}
            />
            <Bar
              dataKey="amount"
              fill="#F97316"
              barSize={50}
              radius={[10, 10, 0, 0]}
              isAnimationActive={true}
              animationDuration={1500}
              animationEasing="ease-out"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
