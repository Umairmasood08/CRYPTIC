import { Link, useParams } from 'react-router-dom';
import AccountLayout from '../../components/account/AccountLayout';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { formatPKR } from '../../data/mockData';

export default function AccountOrderDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { getOrderById, cancelOrder } = useOrders();
  const order = getOrderById(id);

  if (!order || order.customerId !== user?.id) {
    return (
      <AccountLayout title="Order Not Found">
        <p className="text-sm text-[#6e655d] mb-6">
          This order does not exist or belongs to another account.
        </p>
        <Link
          to="/account/orders"
          className="inline-block border border-[#0b0a09] px-6 py-3 text-xs uppercase tracking-[0.2em]"
        >
          Back to Orders
        </Link>
      </AccountLayout>
    );
  }

  const canCancel = order.status === 'Pending' || order.status === 'Confirmed';

  return (
    <AccountLayout title={order.reference} subtitle="Order Details">
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#6e655d]/20 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#6e655d]">
              Placed on {new Date(order.createdAt).toLocaleString()}
            </p>
            <p className="text-sm mt-1">
              Status: <strong>{order.status}</strong> · Payment:{' '}
              <strong>{order.paymentStatus}</strong> ({order.paymentMethod})
            </p>
          </div>
          {canCancel && (
            <button
              type="button"
              onClick={() => cancelOrder(order.id)}
              className="border border-red-700 text-red-700 px-4 py-2 text-xs uppercase tracking-[0.18em] hover:bg-red-700 hover:text-white transition-colors cursor-pointer"
            >
              Request Cancellation
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#f5f1eb] p-5 border border-[#6e655d]/20">
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#6e655d] mb-3">
              Delivery Address
            </h2>
            <p className="text-sm">{order.customer.fullName}</p>
            <p className="text-sm text-[#3d352e]">{order.customer.address}</p>
            <p className="text-sm text-[#3d352e]">
              {order.customer.city}, {order.customer.postalCode}
            </p>
            <p className="text-sm text-[#3d352e] mt-1">
              {order.customer.phone}
            </p>
          </div>

          <div className="bg-[#f5f1eb] p-5 border border-[#6e655d]/20 space-y-2 text-sm">
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#6e655d] mb-3">
              Price Breakdown
            </h2>
            <div className="flex justify-between">
              <span className="text-[#6e655d]">Subtotal</span>
              <span>{formatPKR(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between">
                <span className="text-[#6e655d]">Discount</span>
                <span>− {formatPKR(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#6e655d]">Delivery</span>
              <span>{formatPKR(order.deliveryCharge)}</span>
            </div>
            <div className="flex justify-between border-t border-[#6e655d]/20 pt-2 font-medium">
              <span>Total</span>
              <span>{formatPKR(order.total)}</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-light mb-4">Items</h2>
          <ul className="space-y-3">
            {order.items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-4 border-b border-[#6e655d]/15 pb-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 aspect-[3/4] object-cover bg-[#f5f1eb]"
                />
                <div className="flex-1">
                  <p className="font-display text-xl font-light">{item.name}</p>
                  <p className="text-xs text-[#6e655d]">
                    Size: {item.size} · Qty: {item.quantity}
                  </p>
                </div>
                <span className="text-sm">
                  {formatPKR(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl font-light mb-4">
            Status Timeline
          </h2>
          <ul className="space-y-2 text-xs text-[#3d352e]">
            {(order.statusHistory || []).map((entry, idx) => (
              <li key={idx} className="flex justify-between border-b border-[#6e655d]/10 pb-2">
                <span>
                  <strong>{entry.status}</strong> — {entry.note}
                </span>
                <span className="text-[#6e655d]">
                  {new Date(entry.timestamp).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AccountLayout>
  );
}
