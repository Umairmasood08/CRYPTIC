import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { formatPKR } from '../../data/mockData';
import { downloadCsv } from '../../utils/csvExport';

export default function AdminCustomersPage() {
  const { users } = useAuth();
  const { orders } = useOrders();
  const [search, setSearch] = useState('');

  const customers = users
    .filter((u) => u.role === 'customer')
    .filter((u) => {
      const q = search.trim().toLowerCase();
      return (
        !q ||
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    });

  return (
    <AdminLayout title="Customers" breadcrumb="Customers">
      <div className="flex flex-wrap justify-between gap-4 mb-6">
        <input
          type="text"
          placeholder="Search customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-[#6e655d]/35 px-3 py-2 text-xs bg-white"
        />
        <button
          type="button"
          onClick={() =>
            downloadCsv(
              'cryptic-customers.csv',
              ['Name', 'Email', 'Phone', 'Status', 'Registered'],
              customers.map((c) => [
                c.fullName,
                c.email,
                c.phone,
                c.status,
                c.createdAt,
              ])
            )
          }
          className="border border-[#0b0a09] px-4 py-2 text-xs uppercase tracking-[0.16em] cursor-pointer"
        >
          Export CSV
        </button>
      </div>

      <div className="border border-[#6e655d]/20 bg-white overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#f5f1eb] border-b border-[#6e655d]/20 uppercase text-[#6e655d]">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Orders</th>
              <th className="p-3 text-right">Realized Spend</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => {
              const custOrders = orders.filter((o) => o.customerId === c.id);
              const realizedSpend = custOrders
                .filter((o) => o.status === 'Delivered' && o.paymentStatus === 'Paid')
                .reduce((s, o) => s + o.total, 0);
              return (
                <tr key={c.id} className="border-b border-[#6e655d]/10">
                  <td className="p-3 font-medium">{c.fullName}</td>
                  <td className="p-3">{c.email}</td>
                  <td className="p-3">{c.phone}</td>
                  <td className="p-3">{custOrders.length}</td>
                  <td className="p-3 text-right">{formatPKR(realizedSpend)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
