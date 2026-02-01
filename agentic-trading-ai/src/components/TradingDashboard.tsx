"use client";

import { useMemo, useState } from "react";
import MetricCard from "@/components/MetricCard";
import EquityChart from "@/components/EquityChart";
import TradesTable from "@/components/TradesTable";
import { SimulationReport } from "@/types/trading";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

const formatPercent = (value: number) =>
  `${value.toLocaleString(undefined, {
    maximumFractionDigits: 2,
  })}%`;

const defaultPayload = {
  capital: 1000,
  buyThreshold: 0.58,
  sellThreshold: 0.48,
  maxHoldBars: 6,
};

const TradingDashboard = () => {
  const [capital, setCapital] = useState(defaultPayload.capital);
  const [buyThreshold, setBuyThreshold] = useState(defaultPayload.buyThreshold);
  const [sellThreshold, setSellThreshold] = useState(
    defaultPayload.sellThreshold,
  );
  const [maxHoldBars, setMaxHoldBars] = useState(defaultPayload.maxHoldBars);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<SimulationReport | null>(null);

  const tradeSummary = useMemo(() => {
    if (!report || report.trades.length === 0) return null;
    const baseline = report.trades[0];
    const bestTrade = report.trades.reduce(
      (acc, trade) => (trade.returnPct > acc.returnPct ? trade : acc),
      baseline,
    );
    const worstTrade = report.trades.reduce(
      (acc, trade) => (trade.returnPct < acc.returnPct ? trade : acc),
      baseline,
    );
    return {
      bestTrade,
      worstTrade,
    };
  }, [report]);

  const handleSimulate = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          capital,
          buyThreshold,
          sellThreshold,
          maxHoldBars,
        }),
      });
      if (!response.ok) {
        const message = await response.json();
        throw new Error(message.error ?? "Simulation failed.");
      }
      const data = (await response.json()) as SimulationReport;
      setReport(data);
    } catch (simulationError) {
      setError(
        simulationError instanceof Error
          ? simulationError.message
          : "Unexpected failure.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col gap-12 bg-zinc-50 pb-16 pt-14 dark:bg-zinc-950">
      <header className="mx-auto max-w-5xl px-6">
        <p className="text-xs font-medium uppercase tracking-[0.4em] text-blue-500">
          Autonomous Trading AI
        </p>
        <h1 className="mt-3 text-4xl font-bold text-zinc-900 dark:text-zinc-50 md:text-5xl">
          Quant-driven trade execution studio
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
          Deploy a fully automated decision layer that analyses multi-factor
          signals, generates directional probability forecasts, and executes
          disciplined trade sequences against equity time-series.
        </p>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6">
        <section className="grid gap-6 rounded-3xl border border-zinc-200 bg-white p-8 shadow-lg shadow-zinc-200/40 dark:border-zinc-800 dark:bg-zinc-900/80 dark:shadow-none md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Capital deployment blueprint
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Configure bankroll allocation and probabilistic guardrails. The
              engine continuously retrains on a 70/30 split to adapt its
              classifiers while protecting downside.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
                Bankroll (USD)
                <input
                  type="number"
                  min={100}
                  step={50}
                  value={capital}
                  onChange={(event) =>
                    setCapital(Number.parseFloat(event.target.value))
                  }
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-blue-500"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
                Entry trigger (probability ≥)
                <input
                  type="number"
                  min={0.5}
                  max={0.95}
                  step={0.01}
                  value={buyThreshold}
                  onChange={(event) =>
                    setBuyThreshold(Number.parseFloat(event.target.value))
                  }
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-blue-500"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
                Exit trigger (probability ≤)
                <input
                  type="number"
                  min={0.05}
                  max={0.8}
                  step={0.01}
                  value={sellThreshold}
                  onChange={(event) =>
                    setSellThreshold(Number.parseFloat(event.target.value))
                  }
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-blue-500"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
                Max holding window (bars)
                <input
                  type="number"
                  min={2}
                  max={25}
                  step={1}
                  value={maxHoldBars}
                  onChange={(event) =>
                    setMaxHoldBars(Number.parseFloat(event.target.value))
                  }
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-blue-500"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={handleSimulate}
              disabled={loading}
              className="mt-8 inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/40 transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:cursor-not-allowed disabled:bg-blue-400"
            >
              {loading ? "Optimizing..." : "Run autonomous cycle"}
            </button>
            {error ? (
              <p className="mt-4 text-sm font-medium text-red-500">{error}</p>
            ) : null}
          </div>

          <div className="rounded-2xl bg-zinc-50 p-6 dark:bg-zinc-950/60">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Signal stack
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                Gradient-tuned logistic regression trained on de-trended feature
                space with RSI, momentum, and volume anomalies.
              </li>
              <li>
                Adaptive risk controls enforce probability brackets and maximum
                holding windows to lock in asymmetric payoffs.
              </li>
              <li>
                Equity curve monitoring surfaces live drawdown, compounding
                trajectory, and trade-level profitability.
              </li>
            </ul>
          </div>
        </section>

        {report ? (
          <section className="grid gap-6 md:grid-cols-2">
            <MetricCard
              label="Final bankroll"
              value={formatCurrency(report.finalCapital)}
              helper={`Total gain ${formatPercent(report.totalReturnPct)}`}
            />
            <MetricCard
              label="Win ratio"
              value={formatPercent(report.winRate)}
              helper={`${report.totalTrades} executed sequences`}
            />
            <MetricCard
              label="Average trade return"
              value={formatPercent(report.averageReturnPct)}
              helper={`Max drawdown ${formatPercent(report.maxDrawdownPct)}`}
            />
            <MetricCard
              label="Dataset samples"
              value={report.datasetLength.toLocaleString()}
              helper="70% training / 30% forward simulation"
            />
          </section>
        ) : null}

        {report ? (
          <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <EquityChart data={report.equityCurve} />

            <div className="flex h-80 flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Trade intelligence
              </h3>
              <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-500">
                    Best cycle
                  </p>
                  <p className="mt-1 text-lg font-semibold text-emerald-500">
                    {tradeSummary?.bestTrade
                      ? `${formatPercent(
                          tradeSummary.bestTrade.returnPct,
                        )} | ${tradeSummary.bestTrade.entryDate} → ${tradeSummary.bestTrade.exitDate}`
                      : "Awaiting data"}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-500">
                    Toughest cycle
                  </p>
                  <p className="mt-1 text-lg font-semibold text-red-500">
                    {tradeSummary?.worstTrade
                      ? `${formatPercent(
                          tradeSummary.worstTrade.returnPct,
                        )} | ${tradeSummary.worstTrade.entryDate} → ${tradeSummary.worstTrade.exitDate}`
                      : "Awaiting data"}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-500">
                    Execution cadence
                  </p>
                  <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {report.totalTrades} positions completed
                  </p>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {report ? (
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Trade ledger
            </h2>
            <TradesTable trades={report.trades} />
          </section>
        ) : null}
      </main>
    </div>
  );
};

export default TradingDashboard;
