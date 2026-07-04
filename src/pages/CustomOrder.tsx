import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Sparkles, MessageCircle, Send, Upload, ShieldCheck } from 'lucide-react';

export const CustomOrder: React.FC = () => {
  const { submitCustomOrder, addToast } = useStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [productType, setProductType] = useState('Canvas Painting');
  const [size, setSize] = useState('12 x 16 inches');
  const [colorTheme, setColorTheme] = useState('');
  const [budget, setBudget] = useState(2000);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [message, setMessage] = useState('');
  const [refUrl, setRefUrl] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !phone || !email || !colorTheme || !deliveryDate || !message) {
      addToast('Please fill out all required custom specifications.', 'error');
      return;
    }

    submitCustomOrder({
      name,
      phone,
      email,
      productType,
      size,
      colorTheme,
      budget,
      deliveryDate,
      message,
      referenceImage: refUrl || 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=300'
    });

    // Reset Form
    setName('');
    setPhone('');
    setEmail('');
    setColorTheme('');
    setBudget(2000);
    setDeliveryDate('');
    setMessage('');
    setRefUrl('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Page Header block */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C] flex items-center justify-center gap-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Exclusive Commissioning</span>
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-gray-950">Custom Artwork Commission</h1>
        <div className="w-12 h-1 bg-[#8B5E3C] mx-auto rounded" />
        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-normal">
          Can't find the exact colors, sizes, or designs? Collaborate directly with our studio artists. Let us mold, paint, or press a unique custom creation tailored exclusively for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Form Info & WhatsApp Quick Launch (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#FFF8F0]/80 border border-[#8B5E3C]/10 p-6 rounded-2xl space-y-4">
            <h3 className="font-serif text-lg font-bold text-gray-800">The Commissioning Flow</h3>
            
            <ul className="space-y-4 text-xs text-gray-600 font-normal leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#8B5E3C]/10 text-[#8B5E3C] flex items-center justify-center shrink-0 font-bold">1</span>
                <div>
                  <strong className="text-gray-800 font-semibold block">Submit Specifications</strong>
                  Describe your preferred size, medium, color palette, and provide reference images if any.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#8B5E3C]/10 text-[#8B5E3C] flex items-center justify-center shrink-0 font-bold">2</span>
                <div>
                  <strong className="text-gray-800 font-semibold block">Artist Consultation</strong>
                  Our studio artist will review your budget and parameters, contacting you via WhatsApp within 24 hours.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#8B5E3C]/10 text-[#8B5E3C] flex items-center justify-center shrink-0 font-bold">3</span>
                <div>
                  <strong className="text-gray-800 font-semibold block">Crafting &amp; Shipping</strong>
                  Once deposit is locked, we send weekly progress photos before baking, sealing, and wooden-crating your creation!
                </div>
              </li>
            </ul>
          </div>

          {/* Quick WhatsApp Block */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center space-y-4">
            <h4 className="font-serif text-base font-bold text-gray-800">Need Immediate Advice?</h4>
            <p className="text-xs text-gray-400 font-normal leading-relaxed">
              Skip the form and chat directly with our head artist on WhatsApp for custom sketches and materials options!
            </p>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl text-xs font-semibold shadow-md transition-colors text-center"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Column: Custom Commission Form (8 cols) */}
        <form onSubmit={handleFormSubmit} className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
          <h2 className="font-serif text-lg font-bold text-gray-800 pb-3 border-b border-gray-50 flex items-center gap-2">
            <span>Specify Your Custom Masterpiece</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Contact details row */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Your Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter first & last name"
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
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
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Phone / WhatsApp Number *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Include country code (e.g. 9876543210)"
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
              />
            </div>

            {/* Custom attributes */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Medium Type / Product Category *</label>
              <select
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] font-semibold text-gray-700"
              >
                <option value="Canvas Painting">Canvas Painting</option>
                <option value="Resin Name Plate">Resin Name Plate</option>
                <option value="Ocean Resin Tray / Coasters">Ocean Resin Tray / Coasters</option>
                <option value="Mandala Wall Decor">Mandala Wall Decor</option>
                <option value="Woven Boho Macrame">Woven Boho Macrame</option>
                <option value="Crepe Paper Bouquet">Crepe Paper Bouquet</option>
                <option value="Couple Graphite/Charcoal Portrait">Couple Graphite/Charcoal Portrait</option>
                <option value="Other Clay Accent / Festive Decor">Other Clay Accent / Festive Decor</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Preferred Dimensions / Size *</label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] font-semibold text-gray-700"
              >
                <option value="4 x 4 inches (Mini Mini)">4 x 4 inches (Mini Mini)</option>
                <option value="8 x 10 inches (A4 Table size)">8 x 10 inches (A4 Table size)</option>
                <option value="12 x 16 inches (Medium Wall size)">12 x 16 inches (Medium Wall size)</option>
                <option value="18 x 24 inches (Large Display size)">18 x 24 inches (Large Display size)</option>
                <option value="Custom Size (Mention in details)">Custom Size (Mention in details)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Preferred Color Palette / Theme *</label>
              <input
                type="text"
                required
                value={colorTheme}
                onChange={(e) => setColorTheme(e.target.value)}
                placeholder="e.g. Earthy terracotta, ocean blues & golds, minimalist white"
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Your Target Budget (INR ₹) *</label>
              <input
                type="number"
                required
                min="500"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Required Delivery Date *</label>
              <input
                type="date"
                required
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
              />
            </div>

            {/* Reference image URL */}
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Reference Photo URL (Optional)</label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={refUrl}
                  onChange={(e) => setRefUrl(e.target.value)}
                  placeholder="Paste Unsplash, Imgur or Pinterest photo link..."
                  className="flex-1 bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
                />
                <button
                  type="button"
                  onClick={() => {
                    setRefUrl('https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800');
                    addToast('Demo reference image link loaded.', 'info');
                  }}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-2 rounded-lg text-xs font-bold transition-colors shrink-0"
                >
                  Load Demo Image
                </button>
              </div>
            </div>

            {/* Detailed description */}
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-semibold text-gray-500">Describe the Project Details *</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mention any custom names, specific dried flower elements, gold acrylic lacing levels, or messages you want written on the back of the artwork..."
                className="w-full bg-[#FFF8F0]/30 border border-gray-200 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] text-gray-850"
              />
            </div>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-gray-50">
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>ZERO COMMISSION BROKERAGE FEES GUARANTEED</span>
            </div>
            <button
              type="submit"
              className="bg-[#8B5E3C] hover:bg-[#724C30] text-white py-3 px-6 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Submit Request to Artist</span>
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};
