type StatCardProps = {
  title: string;
  value: string;
  change: string;
};

export function StatCard({ title, value, change }: StatCardProps) {
  const isPositive = change.startsWith("+");

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <div className="mt-3 flex items-end justify-between">
        <h3 className="text-2xl font-semibold text-gray-900">{value}</h3>
        <span
          className={
            isPositive ? "text-sm text-green-600" : "text-sm text-red-600"
          }
        >
          {change}
        </span>
      </div>
    </div>
  );
}
