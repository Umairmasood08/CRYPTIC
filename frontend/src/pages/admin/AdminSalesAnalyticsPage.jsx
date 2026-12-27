import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useOrders } from '../../context/OrderContext';
import { formatPKR } from '../../data/mockData';
import { downloadCsv } from '../../utils/csvExport';

export default function AdminSalesAnalyticsPage() {
  const { orders } = useOrders();
  const [range, setRange] = useState('all');

  const now = new Date();
  const filteredOrders = orders.filter((o) => {
    if (range === 'all') return true;
    const d = new Date(o.createdAt);
    const diffDays = (now - d) / (1000 * 60 * 60 * 24);
    if (range === 'daily') return diffDays <= 1;
    if (range === 'weekly') return diffDays <= 7;
    if (range === 'monthly') return diffDays <= 30;
    return true;
  });

  const realized = filteredOrders.filter(
    (o) => o.status === 'Delivered' && o.paymentStatus === 'Paid'
  );
  const realizedRevenue = realized.reduce((s, o) => s + o.total, 0);
  const avgRealized = realized.length
    ? Math.round(realizedRevenue / realized.length)
    : 0;
  const confirmedValue = filteredOrders
    .filter((o) => ['Confirmed', 'Processing', 'Shipped'].includes(o.status))
    .reduce((s, o) => s + o.total, 0);

  const grossProfit = realized.reduce((sum, ord) => {
    const cost = ord.items.reduce(
      (c, it) => c + (it.unitCost || 0) * it.quantity,
      0
    );
    return sum + (ord.subtotal - ord.discount - cost);
  }, 0);

  return (
    <AdminLayout title="Sales Analytics" breadcrumb="Analytics / Sales">
      <div className="flex flex-wrap justify-between gap-4 mb-6">
        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          className="border border-[#6e655d]/35 px-3 py-2 text-xs bg-white"
        >
          <option value="all">All Time</option>
          <option value="daily">Last 24 Hours</option>
          <option value="weekly">Last 7 Days</option>
          <option value="monthly">Last 30 Days</option>
        </select>

        <button
          type="button"
          onClick={() =>
            downloadCsv(
              'cryptic-sales-report.csv',
              ['Metric', 'Value'],
              [
                ['Order Count', filteredOrders.length],
                ['Realized Revenue (PKR)', realizedRevenue],
                ['Confirmed Order Value (PKR)', confirmedValue],
                ['Average Realized Order (PKR)', avgRealized],
                ['Estimated Gross Profit (PKR)', grossProfit],
              ]
            )
          }
          className="border border-[#0b0a09] px-4 py-2 text-xs uppercase tracking-[0.16em] cursor-pointer"
        >
          Export CSV
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#f5f1eb] border border-[#6e655d]/20 p-5">
          <p className="text-xs uppercase text-[#6e655d]">Realized Revenue</p>
          <p className="font-display text-3xl font-light mt-2">
            {formatPKR(realizedRevenue)}
          </p>
        </div>
        <div className="bg-[#f5f1eb] border border-[#6e655d]/20 p-5">
          <p className="text-xs uppercase text-[#6e655d]">
            Confirmed Order Value
          </p>
          <p className="font-display text-3xl font-light mt-2">
            {formatPKR(confirmedValue)}
          </p>
        </div>
        <div className="bg-[#f5f1eb] border border-[#6e655d]/20 p-5">
          <p className="text-xs uppercase text-[#6e655d]">
            Avg Realized Order
          </p>
          <p className="font-display text-3xl font-light mt-2">
            {formatPKR(avgRealized)}
          </p>
        </div>
        <div className="bg-[#f5f1eb] border border-[#6e655d]/20 p-5">
          <p className="text-xs uppercase text-[#6e655d]">
            Estimated Gross Profit
          </p>
          <p className="font-display text-3xl font-light mt-2">
            {formatPKR(grossProfit)}
          </p>
        </div>
      </div>
    </AdminLayout>
  );
}
