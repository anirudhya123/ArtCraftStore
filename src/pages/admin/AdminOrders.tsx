import React from 'react';
import { useStore } from '../../context/StoreContext';
import { OrderStatusBadge } from '../../components/common/OrderStatusBadge';
import { ShoppingBag, ChevronRight, MapPin, Phone, Mail, Clock, Calendar } from 'lucide-react';
import { OrderStatus } from '../../types';

export const AdminOrders: React.FC = () => {
  const { orders, updateOrderStatus, addToast } = useStore();

  const handleStatusChange = (orderId: string, newStatus: string) => {
    updateOrderStatus(orderId, newStatus as OrderStatus);
    addToast(`Order ${orderId} successfully changed to ${newStatus}.`, 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="font-serif text-xl font-bold text-gray-800">Sales Order Pipelines</h2>
        <p className="text-xs text-gray-400 font-normal">Review, pack, dispatch and deliver orders logged across India.</p>
      </div>

      {orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map((ord) => (
            <div
              key={ord.id}
              className="bg-white border border-gray-150 rounded-2xl shadow-sm overflow-hidden"
            >
              
              {/* Order Primary Details bar */}
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex flex-col md:flex-row justify-between gap-4 items-start md:items-center text-xs">
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                  <div>
                    <span className="text-gray-400 font-bold block uppercase tracking-wider text-[9px]">Order ID</span>
                    <span className="text-gray-900 font-extrabold text-sm">{ord.id}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold block uppercase tracking-wider text-[9px]">Date placed</span>
                    <span className="text-gray-700 font-semibold">{new Date(ord.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold block uppercase tracking-wider text-[9px]">Client name</span>
                    <span className="text-gray-700 font-semibold">{ord.customerName}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold block uppercase tracking-wider text-[9px]">Grand total</span>
                    <span className="text-[#8B5E3C] font-extrabold text-sm">₹{ord.total}</span>
                  </div>
                </div>

                {/* Status modifier dropdown selector */}
                <div className="flex items-center gap-2 font-bold text-gray-700 shrink-0">
                  <span className="text-[10px] uppercase">State Controller:</span>
                  <select
                    value={ord.status}
                    onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                    className="bg-white border border-gray-200 rounded-lg py-1.5 px-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800 font-bold"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Packed">Packed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

              </div>

              {/* Items and Shipment Layout Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-4">
                
                {/* Products Purchased Table lists (Left, 7 cols) */}
                <div className="lg:col-span-7 space-y-3">
                  <h4 className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400 pb-1.5 border-b border-gray-50">Artwork items bought</h4>
                  
                  <div className="divide-y divide-gray-50 space-y-2">
                    {ord.items.map((it, idx) => (
                      <div key={idx} className="flex gap-3 items-center pt-2">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-50 shrink-0 border border-gray-50">
                          <img
                            src={it.product.images[0]}
                            alt={it.product.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="font-serif text-xs font-bold text-gray-800 truncate leading-snug">{it.product.name}</h5>
                          <p className="text-[10px] text-gray-400">Qty: {it.quantity} • {it.product.size}</p>
                        </div>
                        <span className="text-xs font-extrabold text-gray-700 shrink-0">₹{(it.product.discountPrice || it.product.price) * it.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping Location Address Card (Right, 5 cols) */}
                <div className="lg:col-span-5 bg-gray-50/50 p-4 rounded-xl space-y-3 border border-gray-100 text-xs">
                  <h4 className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400 pb-1.5 border-b border-gray-100">Consignee Address Details</h4>
                  
                  <div className="space-y-2 text-gray-650">
                    <div className="flex gap-1.5 items-start">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="font-bold text-gray-800">{ord.customerName}</p>
                        <p className="text-gray-500 font-normal mt-0.5 leading-relaxed">{ord.address}, {ord.city}, {ord.state} - {ord.pincode}</p>
                      </div>
                    </div>

                    <div className="flex gap-1.5 items-center">
                      <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                      <span className="font-bold text-gray-700">{ord.phone}</span>
                    </div>

                    <div className="flex gap-1.5 items-center">
                      <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                      <span className="font-medium text-gray-500">{ord.email}</span>
                    </div>

                    <div className="pt-2 border-t border-gray-100 text-[10px] uppercase font-bold text-gray-450 tracking-wider">
                      Method: <span className="text-[#8B5E3C]">{ord.paymentMethod}</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center text-xs text-gray-400 bg-white rounded-2xl border">
          No consumer sales orders logged yet.
        </div>
      )}

    </div>
  );
};
