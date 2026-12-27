import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useStore();
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings({
      ...form,
      deliveryCharge: Math.max(0, Number(form.deliveryCharge) || 0),
      lowStockThreshold: Math.max(1, Number(form.lowStockThreshold) || 3),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <AdminLayout title="Settings" breadcrumb="Settings">
      <form
        onSubmit={handleSubmit}
        className="max-w-lg bg-[#f5f1eb] border border-[#6e655d]/20 p-6 space-y-4 text-xs"
      >
        <div>
          <label className="block uppercase text-[#6e655d] mb-1">
            Store Name
          </label>
          <input
            type="text"
            value={form.storeName}
            onChange={(e) => setForm({ ...form, storeName: e.target.value })}
            className="w-full border p-2.5 bg-white"
          />
        </div>
        <div>
          <label className="block uppercase text-[#6e655d] mb-1">
            Contact Email
          </label>
          <input
            type="email"
            value={form.contactEmail}
            onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
            className="w-full border p-2.5 bg-white"
          />
        </div>
        <div>
          <label className="block uppercase text-[#6e655d] mb-1">
            Contact Phone
          </label>
          <input
            type="tel"
            value={form.contactPhone}
            onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
            className="w-full border p-2.5 bg-white"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block uppercase text-[#6e655d] mb-1">
              Delivery Charge (PKR)
            </label>
            <input
              type="number"
              value={form.deliveryCharge}
              onChange={(e) =>
                setForm({ ...form, deliveryCharge: e.target.value })
              }
              className="w-full border p-2.5 bg-white"
            />
          </div>
          <div>
            <label className="block uppercase text-[#6e655d] mb-1">
              Low-Stock Threshold
            </label>
            <input
              type="number"
              value={form.lowStockThreshold}
              onChange={(e) =>
                setForm({ ...form, lowStockThreshold: e.target.value })
              }
              className="w-full border p-2.5 bg-white"
            />
          </div>
        </div>
        <button
          type="submit"
          className="bg-[#0b0a09] text-white px-6 py-2.5 uppercase tracking-[0.18em] cursor-pointer"
        >
          Save Settings
        </button>
        {saved && <p className="text-[#3d352e]">Settings saved.</p>}
      </form>
    </AdminLayout>
  );
}
