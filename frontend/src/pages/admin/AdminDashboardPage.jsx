import { Link } from 'react-router-dom';
import AdminLayout from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { formatPKR } from '../../data/mockData';

export default function AdminDashboardPage() {
  const { products, settings } = useStore();
  const { orders } = useOrders();
  const { users } = useAuth();

  const realizedOrders = orders.filter(
    (o) => o.status === 'Delivered' && o.paymentStatus === 'Paid'
  );
  const realizedRevenue = realizedOrders.reduce((s, o) => s + o.total, 0);

  const confirmedOrders = orders.filter((o) =>
    ['Confirmed', 'Processing', 'Shipped'].includes(o.status)
  );
  const confirmedValue = confirmedOrders.reduce((s, o) => s + o.total, 0);

  const estimatedGrossProfit = realizedOrders.reduce((sum, ord) => {
    const orderCost = ord.items.reduce(
      (c, it) => c + (it.unitCost || 0) * it.quantity,
      0
    );
    return sum + (ord.subtotal - ord.discount - orderCost);
  }, 0);

  const customers = users.filter((u) => u.role === 'customer');
  const publishedProducts = products.filter((p) => p.published);
  const lowStockProducts = products.filter(
    (p) => p.stock > 0 && p.stock <= settings.lowStockThreshold
  );
  const outOfStockProducts = products.filter((p) => p.stock === 0);

  const statusCounts = [
    'Pending',
    'Confirmed',
    'Processing',
    'Shipped',
    'Delivered',
    'Cancelled',
  ].map((st) => ({
    status: st,
    count: orders.filter((o) => o.status === st).length,
  }));

  const recentOrders = orders.slice(0, 5);

  return (
    <AdminLayout title="Dashboard" breadcrumb="Overview">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#f5f1eb] border border-[#6e655d]/20 p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-[#6e655d]">
            Realized Revenue (Delivered &amp; Paid)
          </p>
          <p className="font-display text-3xl font-light mt-2">
            {formatPKR(realizedRevenue)}
          </p>
        </div>

        <div className="bg-[#f5f1eb] border border-[#6e655d]/20 p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-[#6e655d]">
            Confirmed Order Value
          </p>
          <p className="font-display text-3xl font-light mt-2">
            {formatPKR(confirmedValue)}
          </p>
        </div>

        <div className="bg-[#f5f1eb] border border-[#6e655d]/20 p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-[#6e655d]">
            Estimated Gross Profit
          </p>
          <p className="font-display text-3xl font-light mt-2">
            {formatPKR(estimatedGrossProfit)}
          </p>
        </div>

        <div className="bg-[#f5f1eb] border border-[#6e655d]/20 p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-[#6e655d]">
            Total Orders / Customers
          </p>
          <p className="font-display text-3xl font-light mt-2">
            {orders.length} / {customers.length}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="border border-[#6e655d]/20 p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-[#6e655d]">
            Total Products
          </p>
          <p className="text-2xl font-light mt-1">{products.length}</p>
        </div>
        <div className="border border-[#6e655d]/20 p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-[#6e655d]">
            Published
          </p>
          <p className="text-2xl font-light mt-1">{publishedProducts.length}</p>
        </div>
        <div className="border border-[#6e655d]/20 p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-[#6e655d]">
            Low Stock (&le; {settings.lowStockThreshold})
          </p>
          <p className="text-2xl font-light mt-1 text-amber-800">
            {lowStockProducts.length}
          </p>
        </div>
        <div className="border border-[#6e655d]/20 p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-[#6e655d]">
            Out of Stock
          </p>
          <p className="text-2xl font-light mt-1 text-red-700">
            {outOfStockProducts.length}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 border border-[#6e655d]/20 p-5 bg-[#f5f1eb]">
          <h2 className="font-display text-2xl font-light mb-4">
            Order Status Breakdown
          </h2>
          <div className="space-y-2.5 text-sm">
            {statusCounts.map((row) => (
              <div
                key={row.status}
                className="flex justify-between border-b border-[#6e655d]/15 pb-2"
              >
                <span>{row.status}</span>
                <span className="font-medium">{row.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 border border-[#6e655d]/20 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-2xl font-light">Recent Orders</h2>
            <Link
              to="/admin/orders"
              className="text-xs uppercase tracking-[0.16em] underline"
            >
              View All
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-[#6e655d]">No orders recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#6e655d]/20 text-[#6e655d] uppercase">
                    <th className="py-2">Ref</th>
                    <th className="py-2">Customer</th>
                    <th className="py-2">Status</th>
                    <th className="py-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((ord) => (
                    <tr key={ord.id} className="border-b border-[#6e655d]/10">
                      <td className="py-2.5 font-medium">{ord.reference}</td>
                      <td className="py-2.5">{ord.customer.fullName}</td>
                      <td className="py-2.5">{ord.status}</td>
                      <td className="py-2.5 text-right">
                        {formatPKR(ord.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
