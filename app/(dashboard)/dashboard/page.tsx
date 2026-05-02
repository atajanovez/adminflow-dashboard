import { stats, orders, revenueData } from "@/data/dashboard";
import { StatCard } from "@/components/StatCard";
import { OrdersTable } from "@/components/OrdersTable";
import { RevenueChart } from "@/components/RevenueChart";

export default function DashboardPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Dashboard</h1>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            change={item.change}
          />
        ))}
      </div>

      <div className="mt-6">
        <RevenueChart data={revenueData} />
      </div>

      <div className="mt-6">
        <OrdersTable orders={orders} />
      </div>
    </>
  );
}
