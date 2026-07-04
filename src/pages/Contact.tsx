import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Mail, Phone, MapPin, MessageCircle, Send, Instagram, Facebook, HelpCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const { addToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      addToast('Please fill out the required name, email, and message fields.', 'error');
      return;
    }

    addToast(`Thank you, ${name}! Your inquiry has been sent to our artist team. We will get back to you via email shortly.`, 'success');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">ArtCraft Studio Support</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-gray-950">Let's Connect</h1>
        <div className="w-12 h-1 bg-[#8B5E3C] mx-auto rounded" />
        <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
          Have a question about frame glass, shipping times to your city, or customized gifts? We are always happy to help!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Direct details (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
            <h3 className="font-serif text-lg font-bold text-gray-800">Direct Contact</h3>

            <div className="space-y-4 text-sm font-medium">
              
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-[#FFF8F0] rounded-xl text-[#8B5E3C] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Studio Headquarters</p>
                  <span className="text-[#2E2E2E] leading-relaxed">123 Fine Arts Lane, Creative Colony, New Delhi, India</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-[#FFF8F0] rounded-xl text-[#8B5E3C] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone Call Support</p>
                  <a href="tel:+919876543210" className="text-[#2E2E2E] hover:text-[#8B5E3C] transition-colors leading-relaxed">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-[#FFF8F0] rounded-xl text-[#8B5E3C] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Response</p>
                  <a href="mailto:support@artcraftstore.com" className="text-[#2E2E2E] hover:text-[#8B5E3C] transition-colors leading-relaxed">
                    support@artcraftstore.com
                  </a>
                </div>
              </div>

            </div>

            {/* Social handles rows */}
            <div className="pt-4 border-t border-gray-50 flex gap-4 text-gray-500 justify-center">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#D9A066] transition-colors" title="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#D9A066] transition-colors" title="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="hover:text-[#D9A066] transition-colors" title="WhatsApp">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>

          </div>

          {/* Quick WhatsApp Block */}
          <div className="bg-[#FFF8F0]/80 border border-[#8B5E3C]/15 p-6 rounded-2xl text-center space-y-3">
            <h4 className="font-serif text-base font-bold text-gray-800">Want an Instant Chat?</h4>
            <p className="text-xs text-gray-500 font-normal leading-relaxed">
              Message the studio directly on WhatsApp to coordinate immediate orders or shipping upgrades!
            </p>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl text-xs font-semibold shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Column: Contact form (8 cols) */}
        <form onSubmit={handleContactSubmit} className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
          <h3 className="font-serif text-lg font-bold text-gray-800 pb-3 border-b border-gray-50">Send a Message</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Your Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter first & last name"
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Your Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Your Phone Number (Optional)</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9876543210"
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Your Message *</label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can our artists help you today? Ask about customized colors, special packaging, corporate orders, etc..."
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-800"
              />
            </div>
          </div>

          <button
            type="submit"
            className="bg-[#8B5E3C] hover:bg-[#724C30] text-white py-3.5 px-6 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Send Secure Inquiry</span>
          </button>
        </form>

      </div>

    </div>
  );
};
