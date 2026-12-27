import AdminLayout from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';
import { useOrders } from '../../context/OrderContext';
import { formatPKR } from '../../data/mockData';
import { downloadCsv } from '../../utils/csvExport';

export default function AdminProductAnalyticsPage() {
  const { products, productEvents } = useStore();
  const { orders } = useOrders();

  const realizedOrders = orders.filter(
    (o) => o.status === 'Delivered' && o.paymentStatus === 'Paid'
  );

  const rows = products.map((p) => {
    const views = productEvents.filter(
      (e) => e.productId === p.id && e.type === 'view'
    ).length;
    const adds = productEvents.filter(
      (e) => e.productId === p.id && e.type === 'add_to_cart'
    ).length;
    let units = 0;
    let revenue = 0;
    realizedOrders.forEach((o) => {
      o.items.forEach((it) => {
        if (it.id === p.id) {
          units += it.quantity;
          revenue += it.unitPrice * it.quantity;
        }
      });
    });
    const ratio = views > 0 ? ((units / views) * 100).toFixed(1) : '0.0';
    return { id: p.id, name: p.name, category: p.category, views, adds, units, revenue, ratio };
  });

  return (
    <AdminLayout title="Product Analytics" breadcrumb="Analytics / Products">
      <div className="flex justify-end mb-6">
        <button
          type="button"
          onClick={() =>
            downloadCsv(
              'cryptic-product-analytics.csv',
              ['Product', 'Category', 'Views', 'Add to Cart', 'Units Sold', 'Realized Revenue', 'Conv %'],
              rows.map((r) => [
                r.name,
                r.category,
                r.views,
                r.adds,
                r.units,
                r.revenue,
                r.ratio,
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
              <th className="p-3">Product</th>
              <th className="p-3">Views</th>
              <th className="p-3">Add to Cart</th>
              <th className="p-3">Units Sold</th>
              <th className="p-3">Conv. Rate</th>
              <th className="p-3 text-right">Realized Revenue</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-[#6e655d]/10">
                <td className="p-3 font-medium">{r.name}</td>
                <td className="p-3">{r.views}</td>
                <td className="p-3">{r.adds}</td>
                <td className="p-3">{r.units}</td>
                <td className="p-3">{r.ratio}%</td>
                <td className="p-3 text-right">{formatPKR(r.revenue)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
