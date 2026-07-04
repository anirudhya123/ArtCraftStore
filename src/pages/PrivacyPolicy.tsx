import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8 font-sans text-gray-600 font-normal leading-relaxed text-sm">
      
      <div className="text-center space-y-2 pb-4 border-b border-gray-100">
        <ShieldCheck className="w-10 h-10 text-[#8B5E3C] mx-auto mb-2" />
        <h1 className="font-serif text-3xl font-bold text-gray-900">Privacy Policy</h1>
        <p className="text-xs text-gray-400">Effective Date: July 3, 2026</p>
      </div>

      <div className="space-y-6">
        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-gray-800">1. Information We Collect</h2>
          <p>
            When you purchase art from ArtCraft Store, request a custom commission, or register an account, we collect personal details you voluntarily provide us, such as your full name, email address, phone/WhatsApp number, shipping address, and reference commission requirements.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-gray-800">2. How We Use Your Information</h2>
          <p>
            We use your shipping address and contact credentials to securely pack, box, and route your orders. We use your phone/WhatsApp number to consult on custom artwork commissions, coordinate colors, and send weekly painting progress photos. We never sell, lease, or distribute your email database to advertising networks.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-gray-800">3. Cookies and Local Storage</h2>
          <p>
            ArtCraft Store utilizes standard client-side <code>localStorage</code> to remember your active shopping cart items, favorites wishlist, user profile sessions, and dashboard order lists. This data remains saved locally inside your browser and can be wiped instantly by clearing your browser cache.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-gray-800">4. Contacting Us</h2>
          <p>
            If you have any questions regarding your data privacy or wish to purge your mock account registry, please contact us at <code>support@artcraftstore.com</code>.
          </p>
        </section>
      </div>

    </div>
  );
};
