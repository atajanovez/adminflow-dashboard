import { orders } from "@/data/dashboard";
import { OrdersTable } from "@/components/OrdersTable";

export default function OrdersPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Orders</h1>
      <OrdersTable orders={orders} />
    </>
  );
}
