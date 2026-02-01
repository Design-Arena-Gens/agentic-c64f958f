"use client";

type MetricCardProps = {
  label: string;
  value: string;
  helper?: string;
};

const MetricCard = ({ label, value, helper }: MetricCardProps) => {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
        {label}
      </p>
      <p className="mt-3 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        {value}
      </p>
      {helper ? (
        <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-500">
          {helper}
        </p>
      ) : null}
    </div>
  );
};

export default MetricCard;

