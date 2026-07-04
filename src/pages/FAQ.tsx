import React from 'react';
import { HelpCircle, ChevronRight } from 'lucide-react';

export const FAQ: React.FC = () => {
  const faqs = [
    {
      q: 'Are all products listed truly handmade?',
      a: 'Yes, 100%! Every single product exhibited in our store—whether it is a textured canvas landscape, a doted Mandala plaque, a clay Ganesha figure, or a multi-layered ocean resin nameplate—is carefully sculpted, painted, laced, or braided entirely by hand in our local workshop. No industrial automated molds or flat digital presses are ever used.'
    },
    {
      q: 'How long does it take to prepare and ship a Custom Order?',
      a: 'Custom commission orders typically require between 5 to 10 business days for our artists to draft, mold, cure (resin requires 48 hours of quiet dust-free curing), seal, and package. Once ready, standard courier transit takes 3 to 5 business days depending on your location.'
    },
    {
      q: 'How do you package fragile glass or resin frames for shipping?',
      a: 'We take art safety extremely seriously. Fragile frames, clay pots, and canvases are first wrapped in thick, non-static eco-friendly honeycomb paper, nested inside thick shock-absorbent thermocol frames, and placed in heavy-duty shipping crates or hard rigid corrugated cardboard boxes labeled "Fragile - Handle with Care".'
    },
    {
      q: 'Can I track my order once dispatched?',
      a: 'Absolutely. As soon as your shipment is packed and registered with our shipping courier, you will receive an automated dispatch notification containing your tracking URL. You can also monitor your order history and live shipping states in real-time from your Customer Dashboard!'
    },
    {
      q: 'What is your policy if an artwork arrives damaged?',
      a: 'In the extremely rare event that your product sustains damage or cracks during transit, we offer a worry-free replacement. Please email us a short video/photo of the damaged package within 24 hours of delivery. We will immediately draft a priority custom replacement for you or process a full refund.'
    },
    {
      q: 'Can I request a custom size or specific color palette?',
      a: 'Yes! That is our specialty. Simply head over to our "Custom Order" page, fill out your preferred dimensions, budget, and description, or tap the quick-link to chat directly with our lead artist on WhatsApp!'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">Artisan Help Center</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-gray-950">Frequently Asked Questions</h1>
        <div className="w-12 h-1 bg-[#8B5E3C] mx-auto rounded" />
        <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
          Need answers about materials safety, shipping insurance, custom commissions, or returns? We have compiled our most frequent patron answers below.
        </p>
      </div>

      {/* Accordion FAQ Block */}
      <div className="space-y-4 pt-4">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="bg-white p-5 rounded-2xl border border-gray-150/80 shadow-sm space-y-2.5 hover:border-[#8B5E3C]/20 transition-all"
          >
            <h3 className="font-serif text-sm sm:text-base font-bold text-[#8B5E3C] flex items-start gap-2">
              <HelpCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{faq.q}</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 font-normal leading-relaxed pl-6">
              {faq.a}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
};
