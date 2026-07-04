import React from 'react';
import { RefreshCcw } from 'lucide-react';

export const ReturnPolicy: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8 font-sans text-gray-600 font-normal leading-relaxed text-sm">
      
      <div className="text-center space-y-2 pb-4 border-b border-gray-100">
        <RefreshCcw className="w-10 h-10 text-[#8B5E3C] mx-auto mb-2" />
        <h1 className="font-serif text-3xl font-bold text-gray-900">Return &amp; Refund Policy</h1>
        <p className="text-xs text-gray-400">Updated Date: July 3, 2026</p>
      </div>

      <div className="space-y-6">
        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-gray-800">1. Transit Damage Insurance</h2>
          <p>
            Because art is fragile, all our deliveries are fully covered by logistics insurance. If an artwork, clay pot, or resin plate arrives cracked or broken, we offer a worry-free replacement.
          </p>
          <div className="p-3 bg-[#FFF8F0] border border-[#8B5E3C]/10 rounded-xl text-xs italic text-[#8B5E3C]">
            <strong>📦 To Claim replacement:</strong> Please record a quick video of the parcel opening within 24 hours of delivery and email it to <code>support@artcraftstore.com</code> along with your order ID.
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-gray-800">2. Custom &amp; Personalized Items</h2>
          <p>
            Any customized paintings, charcoal sketches, name-embossed resin plates, or special botanical preservations cannot be returned or refunded once finalized and dispatched, unless they sustain transit damage. Custom items are crafted specifically to your custom specifications.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-gray-800">3. Standard Items Return</h2>
          <p>
            For standard non-custom items, we accept returns within 7 days of delivery. The item must be unused, in its original state, and packed securely inside its original wooden crate or rigid box setup. The buyer is responsible for return courier fees.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-gray-800">4. Processing Refunds</h2>
          <p>
            Once a return is received and inspected at our New Delhi workshop, we will notify you by email. Approved refunds are processed directly to your original payment gateway within 5-7 business days.
          </p>
        </section>
      </div>

    </div>
  );
};
