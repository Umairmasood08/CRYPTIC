import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';

export default function AdminCouponsPage() {
  const { coupons, addCoupon, updateCoupon, deleteCoupon } = useStore();
  const [form, setForm] = useState({
    code: '',
    type: 'percent',
    value: 10,
    minOrder: 0,
    expiresAt: '2027-12-31',
    usageLimit: 100,
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.code.trim()) return;
    addCoupon({
      code: form.code.trim().toUpperCase(),
      type: form.type,
      value: Number(form.value) || 0,
      minOrder: Number(form.minOrder) || 0,
      expiresAt: form.expiresAt,
      usageLimit: Number(form.usageLimit) || 100,
      active: true,
      description:
        form.type === 'percent'
          ? `${form.value}% Off`
          : `PKR ${Number(form.value).toLocaleString('en-PK')} Off`,
    });
    setForm({ ...form, code: '' });
  };

  return (
    <AdminLayout title="Coupons" breadcrumb="Coupons">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <form
          onSubmit={handleCreate}
          className="lg:col-span-4 bg-[#f5f1eb] border border-[#6e655d]/20 p-5 space-y-3 self-start text-xs"
        >
          <h2 className="font-display text-2xl font-light">Create Coupon</h2>
          <input
            type="text"
            placeholder="Code (e.g. WINTER15)"
            required
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            className="w-full border p-2.5 bg-white uppercase"
          />
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="w-full border p-2.5 bg-white"
          >
            <option value="percent">Percentage (%)</option>
            <option value="fixed">Fixed Amount (PKR)</option>
          </select>
          <input
            type="number"
            placeholder="Value"
            value={form.value}
            onChange={(e) => setForm({ ...form, value: e.target.value })}
            className="w-full border p-2.5 bg-white"
          />
          <input
            type="number"
            placeholder="Minimum Order (PKR)"
            value={form.minOrder}
            onChange={(e) => setForm({ ...form, minOrder: e.target.value })}
            className="w-full border p-2.5 bg-white"
          />
          <input
            type="date"
            value={form.expiresAt}
            onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
            className="w-full border p-2.5 bg-white"
          />
          <button
            type="submit"
            className="w-full bg-[#0b0a09] text-white py-2.5 uppercase tracking-[0.18em] cursor-pointer"
          >
            Add Coupon
          </button>
        </form>

        <div className="lg:col-span-8 border border-[#6e655d]/20 bg-white overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f5f1eb] border-b border-[#6e655d]/20 uppercase text-[#6e655d]">
              <tr>
                <th className="p-3">Code</th>
                <th className="p-3">Discount</th>
                <th className="p-3">Expires</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id} className="border-b border-[#6e655d]/10">
                  <td className="p-3 font-medium">{c.code}</td>
                  <td className="p-3">{c.description}</td>
                  <td className="p-3">{c.expiresAt}</td>
                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => updateCoupon(c.id, { active: !c.active })}
                      className="underline cursor-pointer"
                    >
                      {c.active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      type="button"
                      onClick={() => deleteCoupon(c.id)}
                      className="underline text-red-700 cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
