import { Link } from 'react-router-dom';
import AccountLayout from '../../components/account/AccountLayout';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { formatPKR } from '../../data/mockData';

export default function AccountOrdersPage() {
  const { user } = useAuth();
  const { orders } = useOrders();

  const myOrders = orders.filter((o) => o.customerId === user?.id);

  return (
    <AccountLayout title="Order History" subtitle="Your Purchases">
      {myOrders.length === 0 ? (
        <div className="border border-[#6e655d]/20 p-10 text-center">
          <p className="font-display text-3xl font-light mb-2">
            No orders yet
          </p>
          <p className="text-sm text-[#6e655d] mb-6">
            Orders placed while signed in will appear here.
          </p>
          <Link
            to="/shop"
            className="inline-block border border-[#0b0a09] px-6 py-3 text-xs uppercase tracking-[0.2em]"
          >
            Explore Shop
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myOrders.map((order) => (
            <div
              key={order.id}
              className="border border-[#6e655d]/25 bg-[#f5f1eb] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <p className="font-medium text-sm">{order.reference}</p>
                <p className="text-xs text-[#6e655d] mt-1">
                  {new Date(order.createdAt).toLocaleDateString()} ·{' '}
                  {order.items.length}{' '}
                  {order.items.length === 1 ? 'item' : 'items'}
                </p>
                <p className="text-xs uppercase tracking-[0.16em] mt-2">
                  Status: {order.status} · Payment: {order.paymentStatus}
                </p>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-base font-medium">
                  {formatPKR(order.total)}
                </span>
                <Link
                  to={`/account/orders/${order.id}`}
                  className="border border-[#0b0a09] px-4 py-2 text-xs uppercase tracking-[0.16em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </AccountLayout>
  );
}
