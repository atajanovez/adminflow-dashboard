type Customer = {
  id: string;
  name: string;
  email: string;
  plan: string;
};

export function CustomersTable({ customers }: { customers: Customer[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 px-5 py-4">
        <h2 className="font-semibold text-gray-900">Customers</h2>
      </div>

      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-500">
          <tr>
            <th className="px-5 py-3 font-medium">Customer ID</th>
            <th className="px-5 py-3 font-medium">Name</th>
            <th className="px-5 py-3 font-medium">Email</th>
            <th className="px-5 py-3 font-medium">Plan</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td className="px-5 py-4 font-medium text-gray-900">
                {customer.id}
              </td>
              <td className="px-5 py-4 text-gray-600">{customer.name}</td>
              <td className="px-5 py-4 text-gray-600">{customer.email}</td>
              <td className="px-5 py-4">
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                  {customer.plan}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
