import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useOrders } from '../../context/OrderContext';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../data/mockData';
import { downloadCsv } from '../../utils/csvExport';

const VALID_NEXT = {
  Pending: ['Confirmed', 'Cancelled'],
  Confirmed: ['Processing', 'Cancelled'],
  Processing: ['Shipped'],
  Shipped: ['Delivered'],
  Delivered: [],
  Cancelled: [],
};

export default function AdminOrdersPage() {
  const { orders, setOrders } = useOrders();
  const { adjustStock } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = orders.filter((o) => {
    const q = search.trim().toLowerCase();
    if (
      q &&
      !o.reference.toLowerCase().includes(q) &&
      !o.customer.fullName.toLowerCase().includes(q)
    ) {
      return false;
    }
    if (statusFilter !== 'all' && o.status !== statusFilter) return false;
    return true;
  });

  const transitionStatus = (order, nextStatus) => {
    if (!VALID_NEXT[order.status]?.includes(nextStatus)) return;

    if (nextStatus === 'Cancelled' && !order.stockRestored) {
      order.items.forEach((it) => {
        adjustStock(it.id, it.quantity, `Order ${order.reference} cancelled`);
      });
    }

    const updated = {
      ...order,
      status: nextStatus,
      stockRestored: nextStatus === 'Cancelled' ? true : order.stockRestored,
      paymentStatus:
        nextStatus === 'Delivered' ? 'Paid' : order.paymentStatus,
      statusHistory: [
        ...(order.statusHistory || []),
        {
          status: nextStatus,
          timestamp: new Date().toISOString(),
          note: `Status updated to ${nextStatus} by admin.`,
        },
      ],
    };

    setOrders((prev) => prev.map((o) => (o.id === order.id ? updated : o)));
    setSelected(updated);
  };

  return (
    <AdminLayout title="Orders" breadcrumb="Orders">
      <div className="flex flex-wrap justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Search reference or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-[#6e655d]/35 px-3 py-2 text-xs bg-white"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-[#6e655d]/35 px-3 py-2 text-xs bg-white"
          >
            <option value="all">All Statuses</option>
            {Object.keys(VALID_NEXT).map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() =>
            downloadCsv(
              'cryptic-orders.csv',
              ['Reference', 'Customer', 'Status', 'Payment', 'Total (PKR)', 'Date'],
              filtered.map((o) => [
                o.reference,
                o.customer.fullName,
                o.status,
                o.paymentStatus,
                o.total,
                o.createdAt,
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
              <th className="p-3">Reference</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Payment</th>
              <th className="p-3 text-right">Total</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-[#6e655d]">
                  No orders found.
                </td>
              </tr>
            ) : (
              filtered.map((o) => (
                <tr key={o.id} className="border-b border-[#6e655d]/10">
                  <td className="p-3 font-medium">{o.reference}</td>
                  <td className="p-3">{o.customer.fullName}</td>
                  <td className="p-3">
                    {new Date(o.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-3">{o.status}</td>
                  <td className="p-3">{o.paymentStatus}</td>
                  <td className="p-3 text-right">{formatPKR(o.total)}</td>
                  <td className="p-3 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(o)}
                      className="underline cursor-pointer"
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-[#0b0a09]/50 flex items-center justify-center p-4">
          <div className="bg-[#faf8f5] border w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b pb-3">
              <h2 className="font-display text-2xl font-light">
                {selected.reference}
              </h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="text-xs uppercase underline cursor-pointer"
              >
                Close
              </button>
            </div>
            <div className="text-xs space-y-1">
              <p>
                <strong>Customer:</strong> {selected.customer.fullName} (
                {selected.customer.phone})
              </p>
              <p>
                <strong>Address:</strong> {selected.customer.address},{' '}
                {selected.customer.city}
              </p>
              <p>
                <strong>Status:</strong> {selected.status} ·{' '}
                <strong>Payment:</strong> {selected.paymentStatus}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {(VALID_NEXT[selected.status] || []).map((next) => (
                <button
                  key={next}
                  type="button"
                  onClick={() => transitionStatus(selected, next)}
                  className="bg-[#0b0a09] text-white px-3 py-1.5 text-xs uppercase cursor-pointer"
                >
                  Mark {next}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
