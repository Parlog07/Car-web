"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const defaultRevenueTrend = [
  { label: "May", revenue: 14000, registrations: 120 },
  { label: "Jun", revenue: 22000, registrations: 185 },
  { label: "Jul", revenue: 29000, registrations: 240 },
  { label: "Aug", revenue: 38000, registrations: 310 },
  { label: "Sep", revenue: 48500, registrations: 420 }
];

export function RevenueChart({ data }: { data?: Array<{ label: string; revenue: number }> }) {
  const chartData = data && data.length > 0 ? data : defaultRevenueTrend;

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#d4ff3f" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#d4ff3f" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey="label" stroke="#71717a" tickLine={false} axisLine={false} />
          <YAxis stroke="#71717a" tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              background: "#111111",
              borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.08)"
            }}
          />
          <Area type="monotone" dataKey="revenue" stroke="#d4ff3f" fill="url(#revenueFill)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
