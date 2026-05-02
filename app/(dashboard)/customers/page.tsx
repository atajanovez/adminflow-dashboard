import { customers } from "@/data/dashboard";
import { CustomersTable } from "@/components/CustomersTable";

export default function CustomersPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Customers</h1>
      <CustomersTable customers={customers} />
    </>
  );
}
