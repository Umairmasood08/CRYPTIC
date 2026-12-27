import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import { useAuth } from '../../context/AuthContext';

const ACCOUNT_LINKS = [
  { to: '/account', label: 'Overview', end: true },
  { to: '/account/profile', label: 'Profile' },
  { to: '/account/orders', label: 'Orders' },
  { to: '/account/addresses', label: 'Addresses' },
];

export default function AccountLayout({ title, subtitle, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-36 pb-24 px-6 md:px-14">
        <header className="border-b border-[#6e655d]/20 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-2">
              {subtitle || `Welcome, ${user?.fullName || 'Client'}`}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-light">
              {title}
            </h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] border border-[#0b0a09] px-4 py-2.5 hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors self-start cursor-pointer"
          >
            <LogOut size={14} strokeWidth={1.5} />
            <span>Sign Out</span>
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside className="lg:col-span-3 flex lg:flex-col gap-2 overflow-x-auto pb-2 border-b lg:border-b-0 lg:border-r border-[#6e655d]/20 lg:pr-6">
            {ACCOUNT_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `px-4 py-2.5 text-xs uppercase tracking-[0.18em] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#0b0a09] text-[#f5f1eb]'
                      : 'text-[#6e655d] hover:text-[#0b0a09]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/wishlist"
              className="px-4 py-2.5 text-xs uppercase tracking-[0.18em] whitespace-nowrap text-[#6e655d] hover:text-[#0b0a09]"
            >
              Wishlist
            </Link>
          </aside>

          <div className="lg:col-span-9">{children}</div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
