import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Boxes,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  ShoppingCart,
  Tag,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ADMIN_NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/inventory', label: 'Inventory', icon: Boxes },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/analytics/sales', label: 'Sales Analytics', icon: TrendingUp },
  { to: '/admin/analytics/products', label: 'Product Analytics', icon: BarChart3 },
  { to: '/admin/coupons', label: 'Coupons', icon: Tag },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout({ title, breadcrumb, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#0b0a09] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-[#0b0a09] text-[#f5f1eb] shrink-0">
        <div className="px-6 py-6 border-b border-[#6e655d]/25 flex items-center justify-between">
          <Link to="/" className="font-display text-2xl tracking-[0.18em]">
            CRYPTIC
          </Link>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#d4c4a8]">
            Admin
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 text-xs uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'bg-[#f5f1eb] text-[#0b0a09]'
                      : 'text-[#f5f1eb]/75 hover:bg-[#1a1816] hover:text-[#f5f1eb]'
                  }`
                }
              >
                <Icon size={15} strokeWidth={1.5} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#6e655d]/25 text-xs">
          <p className="text-[#f5f1eb] truncate">{user?.fullName}</p>
          <p className="text-[#6e655d] truncate mb-3">{user?.email}</p>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 border border-[#6e655d]/40 py-2 text-[11px] uppercase tracking-[0.18em] hover:bg-[#1a1816] cursor-pointer"
          >
            <LogOut size={13} strokeWidth={1.5} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0b0a09]/60"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-[#0b0a09] text-[#f5f1eb] h-full flex flex-col">
            <div className="px-5 py-5 border-b border-[#6e655d]/25 flex items-center justify-between">
              <span className="font-display text-xl tracking-[0.18em]">
                CRYPTIC ADMIN
              </span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-1 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 text-xs uppercase tracking-[0.14em] ${
                        isActive
                          ? 'bg-[#f5f1eb] text-[#0b0a09]'
                          : 'text-[#f5f1eb]/75 hover:bg-[#1a1816]'
                      }`
                    }
                  >
                    <Icon size={15} strokeWidth={1.5} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-[#f5f1eb] border-b border-[#6e655d]/20 px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 border border-[#6e655d]/30 cursor-pointer"
              aria-label="Open admin menu"
            >
              <Menu size={18} strokeWidth={1.5} />
            </button>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#6e655d]">
                Admin / {breadcrumb || title}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-light">
                {title}
              </h1>
            </div>
          </div>

          <Link
            to="/shop"
            className="text-xs uppercase tracking-[0.18em] border border-[#0b0a09] px-3.5 py-2 hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
          >
            View Storefront
          </Link>
        </header>

        <main className="flex-1 p-6 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
