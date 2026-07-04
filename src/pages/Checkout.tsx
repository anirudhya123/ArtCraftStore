import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { EmptyState } from '../components/common/EmptyState';
import { ShoppingBag, CreditCard, ChevronRight, CheckCircle2, ShieldCheck } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, getCartSubtotal, getDeliveryCharge, placeOrder, currentUser } = useStore();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Discount from cart
  const discountAmount = Number(searchParams.get('discount') || '0');

  // Address Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  
  // Payment Mode
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [upiId, setUpiId] = useState('');

  // Auto-fill from logged in user profile
  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setEmail(currentUser.email);
      setPhone(currentUser.phone);
      setAddress(currentUser.address);
      setCity('New Delhi');
      setState('Delhi');
      setPincode('110001');
    }
  }, [currentUser]);

  const subtotal = getCartSubtotal();
  const deliveryCharge = getDeliveryCharge();
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryCharge);

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) return;

    if (!name || !email || !phone || !address || !city || !state || !pincode) {
      return;
    }

    const createdOrder = placeOrder({
      name,
      email,
      phone,
      address,
      city,
      state,
      pincode,
      paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : `UPI (${upiId || 'Personal'})`
    });

    if (createdOrder) {
      navigate(`/order-success?orderId=${createdOrder.id}`);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Checkout is Empty"
          description="You cannot checkout with an empty bag. Pick out some gorgeous handmade items first!"
          actionLabel="View Catalogue"
          actionPath="/shop"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Title */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-gray-950">Secure Checkout</h1>
        <p className="text-xs text-gray-400">Complete your shipping and custom details below to finalize your acquisition.</p>
      </div>

      <form onSubmit={handleOrderSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Shipping Address & Payment Forms (Left, 7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Shipping Address Card */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h2 className="font-serif text-lg font-bold text-gray-800 pb-2.5 border-b border-gray-50 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#8B5E3C] text-white flex items-center justify-center font-sans text-xs">1</span>
              <span>Shipping Address Details</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your first & last name"
                  className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">Full Street Address *</label>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House number, apartment name, street block and locality"
                  className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">City *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. New Delhi"
                  className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">State *</label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="e.g. Delhi"
                  className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">Pincode *</label>
                <input
                  type="text"
                  required
                  pattern="[0-9]{6}"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="e.g. 110001"
                  className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Option Card */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h2 className="font-serif text-lg font-bold text-gray-800 pb-2.5 border-b border-gray-50 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#8B5E3C] text-white flex items-center justify-center font-sans text-xs">2</span>
              <span>Payment Protocol</span>
            </h2>

            <div className="space-y-3">
              {/* Cash on Delivery */}
              <label className="flex items-start gap-3 p-3.5 border rounded-xl cursor-pointer hover:bg-[#FFF8F0]/10 transition-colors border-gray-200">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1 accent-[#8B5E3C]"
                />
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                    Cash on Delivery (COD)
                  </span>
                  <p className="text-[10px] text-gray-400 font-normal">Pay with cash when the wooden shipping crate is delivered to your address.</p>
                </div>
              </label>

              {/* UPI */}
              <label className="flex flex-col gap-3 p-3.5 border rounded-xl cursor-pointer hover:bg-[#FFF8F0]/10 transition-colors border-[#8B5E3C]/20 bg-[#FFF8F0]/5">
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                    className="mt-1 accent-[#8B5E3C]"
                  />
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                      Unified Payments Interface (UPI)
                    </span>
                    <p className="text-[10px] text-gray-400 font-normal">Transfer instantly using GooglePay, PhonePe, or BHIM.</p>
                  </div>
                </div>
                {paymentMethod === 'upi' && (
                  <div className="pl-6 animate-fade-in">
                    <input
                      type="text"
                      required={paymentMethod === 'upi'}
                      placeholder="e.g. name@upi"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full max-w-xs bg-white border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
                    />
                  </div>
                )}
              </label>

              {/* Online Payment Indicator */}
              <div className="flex items-start gap-3 p-3.5 border rounded-xl border-gray-100 opacity-50 bg-gray-50/50 cursor-not-allowed">
                <input type="radio" disabled className="mt-1" />
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-gray-400">Credit / Debit Card (Offline for Maintenance)</span>
                  <p className="text-[10px] text-gray-300 font-normal">Visa, Mastercard gateways currently offline for scheduled core bank server maintenance.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Checkout Order Summary Sidebar (Right, 5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h2 className="font-serif text-base font-bold text-gray-800 pb-3 border-b border-gray-50">Art Acquisition Summary</h2>

            {/* Item listing loop */}
            <div className="divide-y divide-gray-50 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => {
                const itemPrice = item.product.discountPrice || item.product.price;
                return (
                  <div key={item.product.id} className="flex gap-3 py-3 items-center">
                    <div className="w-12 h-12 rounded-lg bg-gray-50 overflow-hidden shrink-0 border border-gray-50">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-xs font-semibold text-gray-800 truncate leading-snug">{item.product.name}</h4>
                      <p className="text-[10px] text-gray-400">Qty: {item.quantity} • {item.product.size}</p>
                    </div>
                    <span className="text-xs font-bold text-gray-700 shrink-0">₹{itemPrice * item.quantity}</span>
                  </div>
                );
              })}
            </div>

            {/* Subtotal blocks */}
            <div className="space-y-2 text-xs font-semibold border-t border-gray-100 pt-3">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal ({cart.length} items)</span>
                <span>₹{subtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Coupon Deduction</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-400">
                <span>Standard Delivery Charge</span>
                {deliveryCharge === 0 ? (
                  <span className="text-emerald-600">FREE</span>
                ) : (
                  <span>₹{deliveryCharge}</span>
                )}
              </div>
            </div>

            {/* Total */}
            <div className="border-t border-gray-100 pt-3 flex justify-between items-baseline pb-2">
              <span className="font-serif font-bold text-gray-800 text-sm">Amount Due</span>
              <span className="font-sans font-extrabold text-xl text-[#8B5E3C]">₹{grandTotal}</span>
            </div>

            {/* Place Order CTA Button */}
            <button
              type="submit"
              className="w-full bg-[#8B5E3C] hover:bg-[#724C30] text-white py-3 px-6 rounded-xl font-semibold text-sm shadow-md transition-colors text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Place Your Artistic Order</span>
            </button>

            {/* Security Guarantee badge info */}
            <div className="pt-2 flex items-center justify-center gap-1.5 text-[10px] text-gray-400 font-semibold leading-none">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>SSL SECURED • HANDMADE AUTHENTICITY ASSURED</span>
            </div>
          </div>
        </div>

      </form>

    </div>
  );
};
