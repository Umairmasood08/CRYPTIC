import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';
import { downloadCsv } from '../../utils/csvExport';

export default function AdminInventoryPage() {
  const { products, inventoryLogs, settings, adjustStock } = useStore();
  const [search, setSearch] = useState('');
  const [adjusting, setAdjusting] = useState(null);
  const [delta, setDelta] = useState(0);
  const [reason, setReason] = useState('Restock');

  const filtered = products.filter((p) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      p.name.toLowerCase().includes(q) ||
      (p.sku || '').toLowerCase().includes(q)
    );
  });

  const handleAdjust = (e) => {
    e.preventDefault();
    if (!adjusting || !delta) return;
    adjustStock(adjusting.id, Number(delta), reason);
    setAdjusting(null);
    setDelta(0);
  };

  return (
    <AdminLayout title="Inventory" breadcrumb="Stock">
      <div className="flex flex-wrap justify-between gap-4 mb-6">
        <input
          type="text"
          placeholder="Search SKU or product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-[#6e655d]/35 px-3 py-2 text-xs bg-white"
        />
        <button
          type="button"
          onClick={() =>
            downloadCsv(
              'cryptic-inventory.csv',
              ['SKU', 'Product', 'Stock', 'Status'],
              filtered.map((p) => [
                p.sku,
                p.name,
                p.stock,
                p.stock === 0
                  ? 'Out of Stock'
                  : p.stock <= settings.lowStockThreshold
                    ? 'Low Stock'
                    : 'In Stock',
              ])
            )
          }
          className="border border-[#0b0a09] px-4 py-2 text-xs uppercase tracking-[0.16em] cursor-pointer"
        >
          Export CSV
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 border border-[#6e655d]/20 bg-white overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f5f1eb] border-b border-[#6e655d]/20 uppercase text-[#6e655d]">
              <tr>
                <th className="p-3">SKU</th>
                <th className="p-3">Product</th>
                <th className="p-3">Available</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Adjust</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const status =
                  p.stock === 0
                    ? 'Out of Stock'
                    : p.stock <= settings.lowStockThreshold
                      ? 'Low Stock'
                      : 'In Stock';
                return (
                  <tr key={p.id} className="border-b border-[#6e655d]/10">
                    <td className="p-3 text-[#6e655d]">{p.sku}</td>
                    <td className="p-3 font-medium">{p.name}</td>
                    <td className="p-3">{p.stock}</td>
                    <td className="p-3">{status}</td>
                    <td className="p-3 text-right">
                      <button
                        type="button"
                        onClick={() => setAdjusting(p)}
                        className="underline cursor-pointer"
                      >
                        Adjust
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-4 border border-[#6e655d]/20 bg-[#f5f1eb] p-5">
          <h2 className="font-display text-2xl font-light mb-4">
            Movement History
          </h2>
          {inventoryLogs.length === 0 ? (
            <p className="text-xs text-[#6e655d]">No stock adjustments yet.</p>
          ) : (
            <ul className="space-y-3 text-xs max-h-96 overflow-y-auto">
              {inventoryLogs.slice(0, 15).map((log) => (
                <li
                  key={log.id}
                  className="border-b border-[#6e655d]/15 pb-2 flex justify-between"
                >
                  <div>
                    <p className="font-medium">{log.productName}</p>
                    <p className="text-[#6e655d]">{log.reason}</p>
                  </div>
                  <span className="font-medium">
                    {log.delta > 0 ? `+${log.delta}` : log.delta} →{' '}
                    {log.newStock}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {adjusting && (
        <div className="fixed inset-0 z-50 bg-[#0b0a09]/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleAdjust}
            className="bg-[#faf8f5] border p-6 w-full max-w-sm space-y-4"
          >
            <h3 className="font-display text-2xl font-light">
              Adjust Stock: {adjusting.name}
            </h3>
            <p className="text-xs text-[#6e655d]">
              Current stock: {adjusting.stock}
            </p>
            <input
              type="number"
              placeholder="Delta (e.g. +5 or -2)"
              value={delta}
              onChange={(e) => setDelta(e.target.value)}
              className="w-full border p-2.5 text-xs bg-white"
            />
            <input
              type="text"
              placeholder="Reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border p-2.5 text-xs bg-white"
            />
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setAdjusting(null)}
                className="border px-4 py-2 text-xs uppercase cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#0b0a09] text-white px-4 py-2 text-xs uppercase cursor-pointer"
              >
                Apply
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  );
}
