"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ForecastPoint } from "@/lib/types";

type ForecastChartProps = {
  data: ForecastPoint[];
};

export function ForecastChart({ data }: ForecastChartProps) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: -16, right: 8, top: 12, bottom: 0 }}>
          <defs>
            <linearGradient id="forecastFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#0f766e" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#0f766e" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
          <Tooltip
            cursor={{ stroke: "#0f766e", strokeWidth: 1 }}
            contentStyle={{
              border: "1px solid #d1d5db",
              borderRadius: 8,
              boxShadow: "0 12px 28px rgba(15, 23, 42, 0.12)",
            }}
          />
          <Area
            type="monotone"
            dataKey="forecast"
            stroke="#0f766e"
            strokeWidth={3}
            fill="url(#forecastFill)"
            name="Forecast"
          />
          <Area type="monotone" dataKey="demand" stroke="#2563eb" strokeWidth={2} fill="transparent" name="Actual" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
