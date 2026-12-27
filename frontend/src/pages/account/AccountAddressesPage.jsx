import { useState } from 'react';
import AccountLayout from '../../components/account/AccountLayout';
import { useAuth } from '../../context/AuthContext';

const EMPTY_ADDR = { label: '', address: '', city: '', postalCode: '' };

export default function AccountAddressesPage() {
  const {
    addresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
  } = useAuth();

  const [form, setForm] = useState(EMPTY_ADDR);
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.address.trim() || !form.city.trim()) return;
    if (editingId) {
      updateAddress(editingId, form);
      setEditingId(null);
    } else {
      addAddress(form);
    }
    setForm(EMPTY_ADDR);
  };

  return (
    <AccountLayout title="Addresses" subtitle="Delivery Locations">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="font-display text-2xl font-light">
            {editingId ? 'Edit Address' : 'Add New Address'}
          </h2>
          <input
            type="text"
            placeholder="Label (e.g. Home, Office)"
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
          />
          <input
            type="text"
            placeholder="Street Address *"
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="City *"
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
            />
            <input
              type="text"
              placeholder="Postal Code"
              value={form.postalCode}
              onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
              className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-[#0b0a09] text-[#f5f1eb] px-6 py-3 text-xs uppercase tracking-[0.2em] cursor-pointer"
            >
              {editingId ? 'Save Changes' : 'Add Address'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY_ADDR);
                }}
                className="border border-[#6e655d]/40 px-4 py-3 text-xs uppercase tracking-[0.18em] cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="space-y-4">
          <h2 className="font-display text-2xl font-light">Saved Addresses</h2>
          {addresses.length === 0 ? (
            <p className="text-sm text-[#6e655d] border border-[#6e655d]/20 p-6">
              No saved addresses yet.
            </p>
          ) : (
            addresses.map((addr) => (
              <div
                key={addr.id}
                className="border border-[#6e655d]/25 p-5 bg-[#f5f1eb] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] font-medium">
                    {addr.label || 'Address'}
                  </span>
                  {addr.isDefault && (
                    <span className="text-[10px] uppercase tracking-[0.2em] bg-[#0b0a09] text-[#f5f1eb] px-2 py-0.5">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#3d352e]">{addr.address}</p>
                <p className="text-sm text-[#3d352e]">
                  {addr.city}, {addr.postalCode}
                </p>
                <div className="flex gap-4 pt-2 text-xs uppercase tracking-[0.16em]">
                  {!addr.isDefault && (
                    <button
                      type="button"
                      onClick={() => setDefaultAddress(addr.id)}
                      className="underline cursor-pointer"
                    >
                      Set Default
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(addr.id);
                      setForm({
                        label: addr.label || '',
                        address: addr.address,
                        city: addr.city,
                        postalCode: addr.postalCode || '',
                      });
                    }}
                    className="underline cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteAddress(addr.id)}
                    className="underline text-red-700 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AccountLayout>
  );
}
