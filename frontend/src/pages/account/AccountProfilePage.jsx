import { useState } from 'react';
import AccountLayout from '../../components/account/AccountLayout';
import { useAuth } from '../../context/AuthContext';

export default function AccountProfilePage() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [savedMsg, setSavedMsg] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) return;
    updateProfile({
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
    });
    setSavedMsg('Profile updated in local demo session.');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!pwForm.current || pwForm.next.length < 6 || pwForm.next !== pwForm.confirm) {
      setPwMsg('Ensure new password is 6+ characters and matches confirmation.');
      return;
    }
    setPwForm({ current: '', next: '', confirm: '' });
    setPwMsg('Simulated password change recorded (no backend API connected).');
  };

  return (
    <AccountLayout title="Profile" subtitle="Personal Details">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <h2 className="font-display text-2xl font-light mb-2">
            Contact Information
          </h2>
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-1.5">
              Phone
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
            />
          </div>
          <button
            type="submit"
            className="bg-[#0b0a09] text-[#f5f1eb] px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#3d352e] transition-colors cursor-pointer"
          >
            Save Profile
          </button>
          {savedMsg && <p className="text-xs text-[#3d352e]">{savedMsg}</p>}
        </form>

        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <h2 className="font-display text-2xl font-light mb-2">
            Change Password (Simulated)
          </h2>
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-1.5">
              Current Password
            </label>
            <input
              type="password"
              value={pwForm.current}
              onChange={(e) =>
                setPwForm({ ...pwForm, current: e.target.value })
              }
              className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-1.5">
              New Password
            </label>
            <input
              type="password"
              value={pwForm.next}
              onChange={(e) => setPwForm({ ...pwForm, next: e.target.value })}
              className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-1.5">
              Confirm New Password
            </label>
            <input
              type="password"
              value={pwForm.confirm}
              onChange={(e) =>
                setPwForm({ ...pwForm, confirm: e.target.value })
              }
              className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
            />
          </div>
          <button
            type="submit"
            className="border border-[#0b0a09] px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors cursor-pointer"
          >
            Update Password
          </button>
          {pwMsg && <p className="text-xs text-[#3d352e]">{pwMsg}</p>}
        </form>
      </div>
    </AccountLayout>
  );
}
