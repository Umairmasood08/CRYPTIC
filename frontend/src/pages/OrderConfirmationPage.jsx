import { Link, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useOrders } from '../context/OrderContext';
import { formatPKR } from '../data/mockData';

export default function OrderConfirmationPage() {
  const { id } = useParams();
  const { getOrderById } = useOrders();
  const order = getOrderById(id);

  if (!order) {
    return (
      <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
        <Navbar />
        <main className="flex-1 pt-36 pb-24 px-6 md:px-14 text-center">
          <h1 className="font-display text-5xl font-light mb-4">
            Order Not Found
          </h1>
          <p className="text-sm text-[#6e655d] mb-8">
            We could not locate this order reference in your local session.
          </p>
          <Link
            to="/shop"
            className="inline-block border border-[#0b0a09] px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
          >
            Continue Shopping
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-36 pb-24 px-6 md:px-14 max-w-4xl mx-auto w-full">
        <div className="border-b border-[#6e655d]/20 pb-8 mb-10">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#6e655d] mb-4">
            <CheckCircle2 size={16} strokeWidth={1.5} />
            <span>Order Confirmed</span>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-light">
            Thank you, {order.customer.fullName}
          </h1>
          <p className="text-sm text-[#3d352e] mt-3">
            Order Reference:{' '}
            <strong className="font-medium text-[#0b0a09]">
              {order.reference}
            </strong>
          </p>
          <p className="text-xs text-[#6e655d] mt-2">
            Note: This is a local demo order stored in your browser. No real
            server submission or payment was processed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-[#f5f1eb] p-6 border border-[#6e655d]/20">
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#6e655d] mb-3">
              Delivery Information
            </h2>
            <p className="text-sm">{order.customer.fullName}</p>
            <p className="text-sm text-[#3d352e]">{order.customer.address}</p>
            <p className="text-sm text-[#3d352e]">
              {order.customer.city}, {order.customer.postalCode}
            </p>
            <p className="text-sm text-[#3d352e] mt-2">
              {order.customer.phone} · {order.customer.email}
            </p>
          </div>

          <div className="bg-[#f5f1eb] p-6 border border-[#6e655d]/20">
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#6e655d] mb-3">
              Payment &amp; Summary
            </h2>
            <p className="text-sm">Method: {order.paymentMethod}</p>
            <p className="text-sm text-[#3d352e]">
              Payment Status: {order.paymentStatus}
            </p>
            <p className="text-sm text-[#3d352e]">
              Order Status: {order.status}
            </p>
            <p className="text-lg font-medium mt-3">
              Total: {formatPKR(order.total)}
            </p>
          </div>
        </div>

        <div className="border-t border-[#6e655d]/20 pt-8 mb-12">
          <h2 className="font-display text-3xl font-light mb-6">
            Purchased Pieces
          </h2>
          <ul className="space-y-4">
            {order.items.map((item, idx) => (
              <li
                key={`${item.id}-${idx}`}
                className="flex items-center gap-4 border-b border-[#6e655d]/15 pb-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 aspect-[3/4] object-cover bg-[#f5f1eb]"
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

        <Link
          to="/shop"
          className="inline-block border border-[#0b0a09] px-7 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
        >
          Continue Shopping
        </Link>
      </main>

      <Footer />
    </div>
  );
}
