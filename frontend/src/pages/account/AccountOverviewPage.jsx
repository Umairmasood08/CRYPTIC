import { Link } from 'react-router-dom';
import AccountLayout from '../../components/account/AccountLayout';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useWishlist } from '../../hooks/useWishlist';
import { formatPKR } from '../../data/mockData';

export default function AccountOverviewPage() {
  const { user, addresses } = useAuth();
  const { orders } = useOrders();
  const { wishlistCount } = useWishlist();

  const myOrders = orders.filter((o) => o.customerId === user?.id);
  const recentOrders = myOrders.slice(0, 3);
  const defaultAddress = addresses.find((a) => a.isDefault) || addresses[0];

  return (
    <AccountLayout title="Account Overview">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-[#f5f1eb] p-6 border border-[#6e655d]/20">
          <p className="text-xs uppercase tracking-[0.2em] text-[#6e655d]">
            Orders
          </p>
          <p className="font-display text-4xl font-light mt-2">
            {myOrders.length}
          </p>
        </div>
        <div className="bg-[#f5f1eb] p-6 border border-[#6e655d]/20">
          <p className="text-xs uppercase tracking-[0.2em] text-[#6e655d]">
            Saved Addresses
          </p>
          <p className="font-display text-4xl font-light mt-2">
            {addresses.length}
          </p>
        </div>
        <Link
          to="/wishlist"
          className="bg-[#f5f1eb] p-6 border border-[#6e655d]/20 hover:border-[#0b0a09] transition-colors"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-[#6e655d]">
            Wishlist
          </p>
          <p className="font-display text-4xl font-light mt-2">
            {wishlistCount}
          </p>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="border border-[#6e655d]/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-2xl font-light">Profile</h2>
            <Link
              to="/account/profile"
              className="text-xs uppercase tracking-[0.16em] underline"
            >
              Edit
            </Link>
          </div>
          <p className="text-sm">{user?.fullName}</p>
          <p className="text-sm text-[#6e655d]">{user?.email}</p>
          <p className="text-sm text-[#6e655d]">{user?.phone}</p>
        </div>

        <div className="border border-[#6e655d]/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-2xl font-light">
              Default Address
            </h2>
            <Link
              to="/account/addresses"
              className="text-xs uppercase tracking-[0.16em] underline"
            >
              Manage
            </Link>
          </div>
          {defaultAddress ? (
            <div className="text-sm text-[#3d352e]">
              <p className="text-[#0b0a09]">{defaultAddress.label}</p>
              <p>{defaultAddress.address}</p>
              <p>
                {defaultAddress.city}, {defaultAddress.postalCode}
              </p>
            </div>
          ) : (
            <p className="text-sm text-[#6e655d]">No saved address yet.</p>
          )}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-3xl font-light">Recent Orders</h2>
          <Link
            to="/account/orders"
            className="text-xs uppercase tracking-[0.18em] underline"
          >
            View All
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="text-sm text-[#6e655d] border border-[#6e655d]/20 p-6">
            You have not placed any demo orders yet.
          </p>
        ) : (
          <div className="space-y-3">
            {recentOrders.map((ord) => (
              <Link
                key={ord.id}
                to={`/account/orders/${ord.id}`}
                className="flex items-center justify-between border border-[#6e655d]/20 p-4 hover:border-[#0b0a09] transition-colors"
              >
                <div>
                  <p className="text-sm font-medium">{ord.reference}</p>
                  <p className="text-xs text-[#6e655d]">
                    {new Date(ord.createdAt).toLocaleDateString()} · {ord.status}
                  </p>
                </div>
                <span className="text-sm">{formatPKR(ord.total)}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AccountLayout>
  );
}
