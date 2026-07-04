import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, ShoppingBag, ArrowRight, ShieldCheck, Heart } from 'lucide-react';

export const OrderSuccess: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { orders } = useStore();

  const orderId = searchParams.get('orderId');

  const order = useMemo(() => {
    return orders.find((o) => o.id === orderId);
  }, [orders, orderId]);

  return (
    <div className="max-w-xl mx-auto px-4 py-16 sm:py-24 text-center space-y-6">
      
      {/* Visual Success Accent */}
      <div className="inline-flex p-4 bg-emerald-50 rounded-full text-emerald-600 shadow-sm animate-bounce">
        <CheckCircle2 className="w-16 h-16" />
      </div>

      <div className="space-y-2">
        <span className="text-xs uppercase font-bold tracking-widest text-emerald-600">Purchase Completed</span>
        <h1 className="font-serif text-3xl font-extrabold text-gray-900 leading-tight">Order Confirmed!</h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto font-normal leading-relaxed">
          Hooray! Your order has been registered securely. Our studio artists are preparing to wrap your acquired pieces in protective crates.
        </p>
      </div>

      {/* Summary Box */}
      {order ? (
        <div className="bg-white rounded-2xl border border-gray-150 p-5 text-left space-y-3.5 shadow-sm max-w-md mx-auto">
          <div className="flex justify-between items-center pb-2 border-b border-gray-50 text-xs font-bold uppercase tracking-wider text-gray-400">
            <span>Order Reference</span>
            <span className="text-gray-800 font-extrabold text-sm">{order.id}</span>
          </div>

          <div className="space-y-1.5 text-xs text-gray-600">
            <div>
              <span className="text-gray-400 font-semibold">Consignee:</span> <span className="font-bold text-gray-800">{order.customerName}</span>
            </div>
            <div>
              <span className="text-gray-400 font-semibold">Delivery Address:</span> <span className="font-bold text-gray-800">{order.address}, {order.city}</span>
            </div>
            <div>
              <span className="text-gray-400 font-semibold">Grand Total Paid:</span> <span className="font-extrabold text-[#8B5E3C]">₹{order.total}</span>
            </div>
            <div>
              <span className="text-gray-400 font-semibold">Payment Method:</span> <span className="font-bold text-gray-800">{order.paymentMethod}</span>
            </div>
          </div>

          <div className="p-3 bg-[#FFF8F0] border border-[#8B5E3C]/10 rounded-xl text-[10px] text-[#8B5E3C] leading-normal font-normal">
            <strong>📦 Transit Note:</strong> High-fragile items are packed with dual wooden backing plates. Ships within 2-4 business days. Track state from your dashboard!
          </div>
        </div>
      ) : (
        <div className="p-4 bg-gray-50 rounded-xl text-xs text-gray-400">
          Loading order details... Order Reference: {orderId}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 max-w-sm mx-auto">
        <Link
          to="/shop"
          className="w-full bg-[#8B5E3C] hover:bg-[#724C30] text-white py-3 px-6 rounded-xl font-semibold text-xs shadow-md transition-colors text-center"
        >
          Continue Shopping
        </Link>
        <Link
          to="/dashboard"
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-6 rounded-xl font-semibold text-xs transition-colors text-center"
        >
          View Dashboard Status
        </Link>
      </div>

    </div>
  );
};
