import React from 'react';
import { Scale } from 'lucide-react';

export const TermsAndConditions: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8 font-sans text-gray-600 font-normal leading-relaxed text-sm">
      
      <div className="text-center space-y-2 pb-4 border-b border-gray-100">
        <Scale className="w-10 h-10 text-[#8B5E3C] mx-auto mb-2" />
        <h1 className="font-serif text-3xl font-bold text-gray-900">Terms &amp; Conditions</h1>
        <p className="text-xs text-gray-400">Last Updated: July 3, 2026</p>
      </div>

      <div className="space-y-6">
        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-gray-800">1. Acceptance of Terms</h2>
          <p>
            By browsing, exploring, or purchasing from ArtCraft Store, you agree to comply with and be bound by these Terms and Conditions. Please review them carefully before placing an order.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-gray-800">2. Handmade Characteristics</h2>
          <p>
            All products are entirely hand-crafted. You acknowledge that minor variations in color matching, clay shapes, resin bubbles, lacing levels, paper textures, and custom lettering are a natural and expected characteristic of handmade creations. No two items can be exactly identical.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-gray-800">3. Custom Commissions</h2>
          <p>
            For personalized and custom commission requests submitted via our website, pricing quotes and delivery timelines provided are estimates. Crafting work will only commence once a deposit has been secured.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-gray-800">4. Intellectual Property</h2>
          <p>
            The artist retains all copyright and intellectual reproduction rights of custom paintings, sketches, and carvings, even after purchase, unless explicitly agreed otherwise in a signed contract.
          </p>
        </section>
      </div>

    </div>
  );
};
