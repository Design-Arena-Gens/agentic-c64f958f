"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { EquityPoint } from "@/types/trading";

type EquityChartProps = {
  data: EquityPoint[];
};

const EquityChart = ({ data }: EquityChartProps) => {
  return (
    <div className="h-80 w-full rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        Equity Curve
      </h3>
      <div className="mt-3 h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d4d4d8" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} hide />
            <YAxis
              domain={["dataMin", "dataMax"]}
              tick={{ fontSize: 12 }}
              width={70}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#111",
                borderRadius: "0.75rem",
                borderColor: "#27272a",
                color: "#fafafa",
              }}
            />
            <Line
              type="monotone"
              dataKey="equity"
              stroke="#2563eb"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EquityChart;

