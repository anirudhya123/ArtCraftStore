import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { UserCheck, LogIn, Lock, Mail, Phone, MapPin, Sparkles } from 'lucide-react';

export const Auth: React.FC = () => {
  const { login, registerUser, addToast } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  // Login states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginRole, setLoginRole] = useState<'customer' | 'admin'>('customer');

  // Register states
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regAddress, setRegAddress] = useState('');

  // Find redirect path
  const redirectPath = location.state?.from?.pathname || null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) {
      addToast('Please enter your email address.', 'error');
      return;
    }

    const success = login(loginEmail.trim(), loginRole);
    if (success) {
      if (redirectPath) {
        navigate(redirectPath, { replace: true });
      } else if (loginEmail.toLowerCase() === 'anirudhyad54@gmail.com' || loginRole === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPhone || !regAddress) {
      addToast('Please fill out all registration fields.', 'error');
      return;
    }

    registerUser({
      name: regName,
      email: regEmail,
      phone: regPhone,
      address: regAddress,
      role: 'customer'
    });

    if (redirectPath) {
      navigate(redirectPath, { replace: true });
    } else {
      navigate('/dashboard', { replace: true });
    }
  };

  const loadQuickFill = (role: 'customer' | 'admin') => {
    if (role === 'admin') {
      setLoginEmail('anirudhyad54@gmail.com');
      setLoginRole('admin');
      addToast('Quick-filled Admin credentials.', 'info');
    } else {
      setLoginEmail('arun@creative.com');
      setLoginRole('customer');
      addToast('Quick-filled Customer credentials.', 'info');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-20">
      <div className="bg-white rounded-2xl border border-gray-150 shadow-xl overflow-hidden">
        
        {/* Decorative Top Accent */}
        <div className="bg-[#8B5E3C] py-5 text-center text-white space-y-1">
          <Sparkles className="w-6 h-6 mx-auto text-[#D9A066]" />
          <h2 className="font-serif text-lg font-bold">ArtCraft Store Portal</h2>
          <p className="text-[10px] text-gray-300 font-normal uppercase tracking-wider">Acquire or exhibit handmade masterpieces</p>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-gray-100 bg-gray-50/50 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-3 text-center border-b-2 transition-all ${
              activeTab === 'login'
                ? 'border-[#8B5E3C] text-[#8B5E3C] bg-white font-bold'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`flex-1 py-3 text-center border-b-2 transition-all ${
              activeTab === 'register'
                ? 'border-[#8B5E3C] text-[#8B5E3C] bg-white font-bold'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            Create Account
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          
          {/* TAB 1: LOGIN */}
          {activeTab === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              
              {/* Quick Fill Helpers */}
              <div className="p-3 bg-[#FFF8F0] border border-[#8B5E3C]/10 rounded-xl space-y-2">
                <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#8B5E3C] text-center">Demo Fast Sign-In</p>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
                  <button
                    type="button"
                    onClick={() => loadQuickFill('customer')}
                    className="py-1.5 px-3 rounded bg-white hover:bg-[#FFF8F0] text-gray-700 border transition-all text-center"
                  >
                    Load Customer Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => loadQuickFill('admin')}
                    className="py-1.5 px-3 rounded bg-white hover:bg-[#FFF8F0] text-gray-700 border transition-all text-center"
                  >
                    Load Admin Demo
                  </button>
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">Registered Email Address</label>
                <div className="relative flex items-center">
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 pl-9 pr-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
                  />
                  <Mail className="w-4 h-4 absolute left-3 text-gray-400" />
                </div>
              </div>

              {/* Role Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500 font-sans">Login Portal Type</label>
                <div className="grid grid-cols-2 gap-3 text-xs font-bold text-gray-700">
                  <label className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer select-none transition-all ${
                    loginRole === 'customer' ? 'border-[#8B5E3C] bg-[#FFF8F0]/20 text-[#8B5E3C]' : 'border-gray-150'
                  }`}>
                    <input
                      type="radio"
                      name="role"
                      checked={loginRole === 'customer'}
                      onChange={() => setLoginRole('customer')}
                      className="accent-[#8B5E3C]"
                    />
                    <span>Customer</span>
                  </label>
                  <label className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer select-none transition-all ${
                    loginRole === 'admin' ? 'border-[#8B5E3C] bg-[#FFF8F0]/20 text-[#8B5E3C]' : 'border-gray-150'
                  }`}>
                    <input
                      type="radio"
                      name="role"
                      checked={loginRole === 'admin'}
                      onChange={() => setLoginRole('admin')}
                      className="accent-[#8B5E3C]"
                    />
                    <span>Administrator</span>
                  </label>
                </div>
              </div>

              {/* Login Submit CTA */}
              <button
                type="submit"
                className="w-full bg-[#8B5E3C] hover:bg-[#724C30] text-white py-3 rounded-xl font-semibold text-xs shadow-md transition-colors flex items-center justify-center gap-2 pt-2.5 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In Securely</span>
              </button>

            </form>
          )}

          {/* TAB 2: REGISTER */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter first & last name"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="9876543210"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
                />
              </div>

              {/* Address */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">Full Shipping Address</label>
                <textarea
                  required
                  rows={3}
                  placeholder="House number, street name, block area, and pincode..."
                  value={regAddress}
                  onChange={(e) => setRegAddress(e.target.value)}
                  className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
                />
              </div>

              {/* Submit Register CTA */}
              <button
                type="submit"
                className="w-full bg-[#8B5E3C] hover:bg-[#724C30] text-white py-3 rounded-xl font-semibold text-xs shadow-md transition-colors flex items-center justify-center gap-2 pt-2 cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                <span>Create &amp; Log In</span>
              </button>

            </form>
          )}

        </div>
      </div>
    </div>
  );
};
