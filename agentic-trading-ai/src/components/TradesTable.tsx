"use client";

import { Trade } from "@/types/trading";

type TradesTableProps = {
  trades: Trade[];
};

const TradesTable = ({ trades }: TradesTableProps) => {
  if (!trades.length) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 text-sm text-zinc-500 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
        No completed trades in the current simulation window.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <table className="min-w-full divide-y divide-zinc-200 text-sm dark:divide-zinc-700">
        <thead className="bg-zinc-50 dark:bg-zinc-800/50">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Entry
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Exit
            </th>
            <th className="px-4 py-3 text-right font-medium text-zinc-500 dark:text-zinc-400">
              Entry Price
            </th>
            <th className="px-4 py-3 text-right font-medium text-zinc-500 dark:text-zinc-400">
              Exit Price
            </th>
            <th className="px-4 py-3 text-right font-medium text-zinc-500 dark:text-zinc-400">
              Profit
            </th>
            <th className="px-4 py-3 text-right font-medium text-zinc-500 dark:text-zinc-400">
              Return %
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {trades.map((trade) => (
            <tr key={`${trade.entryDate}-${trade.exitDate}`}>
              <td className="px-4 py-3 font-medium text-zinc-700 dark:text-zinc-100">
                {trade.entryDate}
              </td>
              <td className="px-4 py-3 text-zinc-600 dark:text-zinc-300">
                {trade.exitDate}
              </td>
              <td className="px-4 py-3 text-right text-zinc-600 dark:text-zinc-300">
                ${trade.entryPrice.toFixed(2)}
              </td>
              <td className="px-4 py-3 text-right text-zinc-600 dark:text-zinc-300">
                ${trade.exitPrice.toFixed(2)}
              </td>
              <td
                className={`px-4 py-3 text-right font-medium ${
                  trade.profit >= 0 ? "text-emerald-500" : "text-red-500"
                }`}
              >
                ${trade.profit.toFixed(2)}
              </td>
              <td
                className={`px-4 py-3 text-right font-medium ${
                  trade.returnPct >= 0 ? "text-emerald-500" : "text-red-500"
                }`}
              >
                {trade.returnPct.toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TradesTable;

