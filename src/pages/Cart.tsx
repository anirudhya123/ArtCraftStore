import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { EmptyState } from '../components/common/EmptyState';
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft, Tag, Percent } from 'lucide-react';

export const Cart: React.FC = () => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    getCartSubtotal,
    getCartTotal,
    getDeliveryCharge,
    addToast
  } = useStore();

  const [couponCode, setCouponCode] = useState('');
  const [activeDiscount, setActiveDiscount] = useState(0); // percentage

  const subtotal = getCartSubtotal();
  const deliveryCharge = getDeliveryCharge();
  
  // Coupon logic
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'ART10') {
      setActiveDiscount(10);
      addToast('Success! Coupon code ART10 has been applied for a 10% discount.', 'success');
    } else {
      addToast('Invalid coupon code. Try using ART10!', 'error');
    }
  };

  const discountAmount = Math.round((subtotal * activeDiscount) / 100);
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryCharge);

  if (cart.length === 0) {
    return (
      <div className="py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Your Shopping Cart is Empty"
          description="It looks like you haven't added any handcrafted products to your cart yet. Browse our exhibitions to discover unique creations!"
          actionLabel="Explore Gallery"
          actionPath="/shop"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Title */}
      <h1 className="font-serif text-3xl font-bold text-gray-950">Your Shopping Cart ({cart.length} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Cart Item List (Left column, 8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 p-4 bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-400 border-b border-gray-100">
              <span className="col-span-6">Artwork Detail</span>
              <span className="col-span-2 text-center">Price</span>
              <span className="col-span-2 text-center">Quantity</span>
              <span className="col-span-2 text-right">Subtotal</span>
            </div>

            <div className="divide-y divide-gray-100">
              {cart.map((item) => {
                const itemPrice = item.product.discountPrice || item.product.price;
                const itemSubtotal = itemPrice * item.quantity;

                return (
                  <div key={item.product.id} className="grid grid-cols-1 sm:grid-cols-12 p-4 items-center gap-4">
                    {/* Item Image and Name */}
                    <div className="col-span-1 sm:col-span-6 flex gap-4 items-center">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 rounded-xl overflow-hidden shrink-0 border border-gray-100">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                          {item.product.category}
                        </span>
                        <Link to={`/product/${item.product.slug}`} className="block">
                          <h4 className="font-serif text-sm sm:text-base font-semibold text-gray-800 hover:text-[#8B5E3C] leading-tight line-clamp-1">
                            {item.product.name}
                          </h4>
                        </Link>
                        <p className="text-xs text-gray-400">Size: {item.product.size}</p>
                        
                        {/* Remove button for mobile */}
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="sm:hidden text-xs text-red-500 hover:text-red-600 flex items-center gap-1 font-semibold pt-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    {/* Price Column */}
                    <div className="col-span-1 sm:col-span-2 text-left sm:text-center">
                      <span className="sm:hidden text-xs font-semibold text-gray-400 mr-2">Price:</span>
                      <span className="text-sm font-semibold text-gray-800">₹{itemPrice}</span>
                    </div>

                    {/* Quantity Selector */}
                    <div className="col-span-1 sm:col-span-2 flex justify-start sm:justify-center">
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="px-2.5 py-1 hover:bg-gray-50 text-gray-600 font-bold"
                        >
                          -
                        </button>
                        <span className="px-3 py-1 text-xs font-semibold text-gray-800 bg-gray-50/50 w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="px-2.5 py-1 hover:bg-gray-50 text-gray-600 font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Subtotal Column */}
                    <div className="col-span-1 sm:col-span-2 text-left sm:text-right flex justify-between sm:justify-end items-center">
                      <span className="sm:hidden text-xs font-semibold text-gray-400">Subtotal:</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-[#8B5E3C]">₹{itemSubtotal}</span>
                        {/* Remove Button on Desktop */}
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="hidden sm:block text-gray-400 hover:text-red-500 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8B5E3C] hover:text-[#724C30] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Continue Shopping</span>
            </Link>
            <p className="text-xs text-gray-400 italic">
              *Handmade products are strictly packed and boxed with dual-layer security layers.
            </p>
          </div>
        </div>

        {/* Order Summary (Right Column, 4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Coupon Code Panel */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-3">
            <h3 className="font-serif text-base font-bold text-gray-800 flex items-center gap-2">
              <Tag className="w-4 h-4 text-[#8B5E3C]" />
              <span>Have a Promo Code?</span>
            </h3>
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter code (Try: ART10)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] placeholder-gray-400"
              />
              <button
                type="submit"
                className="bg-[#2E2E2E] hover:bg-black text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors shrink-0 animate-pulse"
              >
                Apply
              </button>
            </form>
            <p className="text-[10px] text-gray-400 font-normal">Use the code <strong className="text-[#8B5E3C]">ART10</strong> to instantly grab 10% off details!</p>
          </div>

          {/* Checkout Totals Summary */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="font-serif text-base font-bold text-gray-800 pb-3 border-b border-gray-100">Order Summary</h3>

            <div className="space-y-2.5 text-sm font-medium">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal ({cart.length} items)</span>
                <span className="text-gray-800 font-semibold">₹{subtotal}</span>
              </div>
              
              {activeDiscount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span className="flex items-center gap-1">
                    <Percent className="w-3.5 h-3.5" />
                    <span>Coupon Discount (10%)</span>
                  </span>
                  <span className="font-bold">-₹{discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between text-gray-500">
                <span>Delivery Charge</span>
                {deliveryCharge === 0 ? (
                  <span className="text-emerald-600 font-bold">FREE Delivery</span>
                ) : (
                  <span className="text-gray-800 font-semibold">₹{deliveryCharge}</span>
                )}
              </div>

              {deliveryCharge > 0 && (
                <div className="p-3 bg-[#FFF8F0] border border-[#8B5E3C]/10 rounded-xl text-[11px] text-[#8B5E3C] leading-normal font-normal">
                  💡 Shop for <strong>₹{999 - subtotal}</strong> more to qualify for <strong>FREE DELIVERY</strong>!
                </div>
              )}
            </div>

            <div className="border-t border-gray-100 pt-4 flex justify-between items-baseline">
              <span className="font-serif font-bold text-gray-800 text-base">Grand Total</span>
              <span className="font-sans font-extrabold text-2xl text-[#8B5E3C]">₹{grandTotal}</span>
            </div>

            {/* CTA checkout button */}
            <Link
              to={`/checkout?discount=${discountAmount}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#8B5E3C] hover:bg-[#724C30] text-white py-3.5 px-6 rounded-xl font-semibold text-sm shadow-md transition-colors text-center"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4 animate-pulse" />
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};
