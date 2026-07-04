import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { OrderStatusBadge } from '../components/common/OrderStatusBadge';
import { ProductCard } from '../components/product/ProductCard';
import { EmptyState } from '../components/common/EmptyState';
import { User, ShoppingBag, Heart, MapPin, LogOut, CheckCircle2, ChevronRight, Clock, Box } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { currentUser, orders, products, wishlist, updateUserProfile, logout } = useStore();
  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'wishlist' | 'addresses'>('orders');

  // Profile Edit states
  const [profName, setProfName] = useState(currentUser?.name || '');
  const [profPhone, setProfPhone] = useState(currentUser?.phone || '');
  const [profAddress, setProfAddress] = useState(currentUser?.address || '');

  if (!currentUser) return null;

  // Filter orders made by this user
  const userOrders = orders.filter((o) => o.email === currentUser.email || o.userId === currentUser.id);

  // Filter wishlist products
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      ...currentUser,
      name: profName,
      phone: profPhone,
      address: profAddress
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Dashboard Top Banner */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm mb-10">
        <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
          <div className="w-16 h-16 rounded-full bg-[#FFF8F0] text-[#8B5E3C] flex items-center justify-center font-bold text-xl border-2 border-[#8B5E3C]/20 shadow-sm shrink-0">
            {currentUser.name.charAt(0)}
          </div>
          <div className="space-y-1">
            <h1 className="font-serif text-2xl font-bold text-gray-900">{currentUser.name}</h1>
            <p className="text-xs text-gray-400 font-medium">Customer Member since 2026 • {currentUser.email}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold rounded-xl shadow-sm transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Nav (Left, 1 col) */}
        <div className="lg:col-span-1 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm h-fit space-y-1">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all text-left ${
              activeTab === 'orders'
                ? 'bg-[#8B5E3C] text-white shadow-md'
                : 'text-gray-500 hover:bg-[#FFF8F0] hover:text-[#8B5E3C]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>My Art Orders</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all text-left ${
              activeTab === 'profile'
                ? 'bg-[#8B5E3C] text-white shadow-md'
                : 'text-gray-500 hover:bg-[#FFF8F0] hover:text-[#8B5E3C]'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Artist Profile</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all text-left ${
              activeTab === 'wishlist'
                ? 'bg-[#8B5E3C] text-white shadow-md'
                : 'text-gray-500 hover:bg-[#FFF8F0] hover:text-[#8B5E3C]'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>My Wishlist ({wishlistProducts.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all text-left ${
              activeTab === 'addresses'
                ? 'bg-[#8B5E3C] text-white shadow-md'
                : 'text-gray-500 hover:bg-[#FFF8F0] hover:text-[#8B5E3C]'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Saved Addresses</span>
          </button>
        </div>

        {/* Tab Content Display Panels (Right, 3 cols) */}
        <div className="lg:col-span-3">
          
          {/* TAB 1: ART ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="border-b border-gray-100 pb-3 flex justify-between items-baseline">
                <h2 className="font-serif text-xl font-bold text-gray-800">Your Acquisition History</h2>
                <span className="text-[10px] bg-gray-100 text-gray-400 font-bold px-2.5 py-1 rounded-full">{userOrders.length} Orders</span>
              </div>

              {userOrders.length > 0 ? (
                <div className="space-y-6">
                  {userOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="bg-white border border-gray-150 rounded-2xl shadow-sm overflow-hidden"
                    >
                      {/* Order Title Header */}
                      <div className="p-4 bg-gray-50 border-b border-gray-100 flex flex-col sm:flex-row justify-between gap-3 text-xs text-gray-500 font-semibold">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                          <div>
                            <span className="text-gray-450 text-[10px] uppercase font-bold block">Order ID</span>
                            <span className="text-gray-800 font-extrabold">{ord.id}</span>
                          </div>
                          <div>
                            <span className="text-gray-450 text-[10px] uppercase font-bold block">Placed On</span>
                            <span className="text-gray-800">{new Date(ord.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div>
                            <span className="text-gray-450 text-[10px] uppercase font-bold block">Grand Total</span>
                            <span className="text-[#8B5E3C] font-extrabold">₹{ord.total}</span>
                          </div>
                        </div>
                        <div className="self-start sm:self-center">
                          <OrderStatusBadge status={ord.status} />
                        </div>
                      </div>

                      {/* Purchased Artworks Loop */}
                      <div className="divide-y divide-gray-55 p-4 bg-white space-y-3">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="flex gap-4 items-center pt-2">
                            <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
                              <img
                                src={it.product.images[0]}
                                alt={it.product.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-serif text-xs font-semibold text-gray-800 truncate leading-snug">{it.product.name}</h4>
                              <p className="text-[10px] text-gray-400">Qty: {it.quantity} • Size: {it.product.size}</p>
                            </div>
                            <span className="text-xs font-bold text-gray-800 shrink-0">₹{(it.product.discountPrice || it.product.price) * it.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Footer logistics tracking */}
                      <div className="px-4 py-3 bg-gray-50/50 border-t border-gray-100 text-[11px] text-gray-500 flex items-center justify-between font-medium">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#8B5E3C]" />
                          <span>Status: <strong>Your order is {ord.status.toLowerCase()}</strong></span>
                        </span>
                        <span className="text-gray-400">Paid via {ord.paymentMethod}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={ShoppingBag}
                  title="No Orders Found"
                  description="You haven't placed any order for paintings or resin artifacts yet. Browse our exhibitions to place your first order!"
                  actionLabel="Go to Shop"
                  actionPath="/shop"
                />
              )}
            </div>
          )}

          {/* TAB 2: PROFILE EDIT */}
          {activeTab === 'profile' && (
            <div className="space-y-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h2 className="font-serif text-xl font-bold text-gray-800 pb-3 border-b border-gray-50">Profile Specifications</h2>

              <form onSubmit={handleProfileSave} className="space-y-4">
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-500">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={profName}
                    onChange={(e) => setProfName(e.target.value)}
                    className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] font-semibold text-gray-700"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-500">Email (Cannot Change)</label>
                    <input
                      type="text"
                      disabled
                      value={currentUser.email}
                      className="w-full bg-gray-50 border border-gray-150 rounded-lg py-2.5 px-3 text-xs text-gray-400 cursor-not-allowed font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-500">Phone Number</label>
                    <input
                      type="text"
                      required
                      value={profPhone}
                      onChange={(e) => setProfPhone(e.target.value)}
                      className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] font-semibold text-gray-700"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-500">Default Shipping Address</label>
                  <textarea
                    required
                    rows={3}
                    value={profAddress}
                    onChange={(e) => setProfAddress(e.target.value)}
                    className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] font-semibold text-gray-700"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#8B5E3C] hover:bg-[#724C30] text-white py-2.5 px-6 rounded-xl font-semibold text-xs shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>

              </form>
            </div>
          )}

          {/* TAB 3: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <h2 className="font-serif text-xl font-bold text-gray-800 pb-3 border-b border-[#FAF6F0]">Saved Favorites ({wishlistProducts.length})</h2>

              {wishlistProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {wishlistProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={Heart}
                  title="Wishlist is Empty"
                  description="Tap the heart icon on any artwork inside our gallery to pin it here so you can purchase or consult later."
                  actionLabel="Go to Gallery"
                  actionPath="/shop"
                />
              )}
            </div>
          )}

          {/* TAB 4: ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h2 className="font-serif text-xl font-bold text-gray-800 pb-3 border-b border-gray-50">Saved Address Entries</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 border border-[#8B5E3C]/20 bg-[#FFF8F0]/10 rounded-xl relative">
                  <span className="absolute top-3 right-3 bg-[#8B5E3C]/10 text-[#8B5E3C] text-[10px] font-bold px-2 py-0.5 rounded uppercase">Primary</span>
                  <p className="font-bold text-sm text-gray-800 mb-1">{currentUser.name}</p>
                  <p className="text-xs text-gray-500 font-normal leading-relaxed">{currentUser.address}</p>
                  <p className="text-xs text-gray-400 font-semibold mt-3">Phone: {currentUser.phone}</p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
