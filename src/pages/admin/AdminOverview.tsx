import React from 'react';
import { useStore } from '../../context/StoreContext';
import { AdminStatsCard } from '../../components/admin/AdminStatsCard';
import { OrderStatusBadge } from '../../components/common/OrderStatusBadge';
import { Link } from 'react-router-dom';
import { IndianRupee, ShoppingBag, Users, Layers, MessageSquare, ArrowRight, Clock } from 'lucide-react';

export const AdminOverview: React.FC = () => {
  const { orders, products, customRequests } = useStore();

  // Financial computations
  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const totalOrders = orders.length;
  
  // Unique customers based on email
  const uniqueCustomers = new Set(orders.map((o) => o.email.toLowerCase())).size + 1; // including default admin

  const activeProductsCount = products.length;

  const pendingOrders = orders.filter((o) => o.status === 'Pending').length;
  const pendingRequests = customRequests.filter((r) => r.status === 'Pending').length;

  return (
    <div className="space-y-8">
      
      {/* 1. Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AdminStatsCard
          title="Total Gross Revenue"
          value={`₹${totalRevenue}`}
          icon={IndianRupee}
          description="Excluding Cancelled transactions"
          trend={{ type: 'up', label: '14.5%' }}
        />

        <AdminStatsCard
          title="Sales Orders"
          value={totalOrders}
          icon={ShoppingBag}
          description={`${pendingOrders} orders pending ship`}
          trend={{ type: 'up', label: '8.2%' }}
        />

        <AdminStatsCard
          title="Active Customers"
          value={uniqueCustomers}
          icon={Users}
          description="Collector profiles logged"
          trend={{ type: 'up', label: '21%' }}
        />

        <AdminStatsCard
          title="Craft Inventory"
          value={activeProductsCount}
          icon={Layers}
          description="Available in active gallery"
        />
      </div>

      {/* 2. Live Queues Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent Orders queue */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-gray-50">
            <h3 className="font-serif text-base font-bold text-gray-800">Recent Customer Purchases</h3>
            <Link
              to="/admin/orders"
              className="text-xs text-[#8B5E3C] hover:underline font-bold flex items-center gap-1"
            >
              <span>View All Queue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {orders.length > 0 ? (
            <div className="divide-y divide-gray-50 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-gray-400 font-bold border-b border-gray-50 pb-2">
                    <th className="py-2">Order ID</th>
                    <th className="py-2">Client</th>
                    <th className="py-2">Amount</th>
                    <th className="py-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-gray-700 font-medium">
                  {orders.slice(0, 5).map((ord) => (
                    <tr key={ord.id} className="hover:bg-gray-55/30 transition-colors">
                      <td className="py-2.5 font-bold text-gray-900">{ord.id}</td>
                      <td className="py-2.5">{ord.customerName}</td>
                      <td className="py-2.5 text-[#8B5E3C] font-bold">₹{ord.total}</td>
                      <td className="py-2.5 text-right">
                        <OrderStatusBadge status={ord.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-10 text-center text-xs text-gray-400">
              No orders placed yet.
            </div>
          )}
        </div>

        {/* Recent Custom Order requests */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-gray-50">
            <h3 className="font-serif text-base font-bold text-gray-800">Recent Custom Commissions</h3>
            <Link
              to="/admin/custom-requests"
              className="text-xs text-[#8B5E3C] hover:underline font-bold flex items-center gap-1"
            >
              <span>View Requests</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {customRequests.length > 0 ? (
            <div className="divide-y divide-gray-50 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-gray-400 font-bold border-b border-gray-50 pb-2">
                    <th className="py-2">ID</th>
                    <th className="py-2">Client</th>
                    <th className="py-2">Medium</th>
                    <th className="py-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-gray-700 font-medium">
                  {customRequests.slice(0, 5).map((req) => (
                    <tr key={req.id} className="hover:bg-gray-55/30 transition-colors">
                      <td className="py-2.5 font-bold text-gray-900">{req.id}</td>
                      <td className="py-2.5">{req.name}</td>
                      <td className="py-2.5 text-[#8B5E3C] font-bold">{req.productType}</td>
                      <td className="py-2.5 text-right">
                        <OrderStatusBadge status={req.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-10 text-center text-xs text-gray-400">
              No custom commission requests registered yet.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
