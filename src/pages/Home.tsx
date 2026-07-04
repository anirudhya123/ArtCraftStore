import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';
import { Sparkles, ArrowRight, ShieldCheck, HeartHandshake, Truck, UserCheck, MessageCircle, HelpCircle, Mail, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const { products, categories, addToast } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const navigate = useNavigate();

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);
  const bestSellerProducts = products.filter((p) => p.isBestSeller).slice(0, 4);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      addToast('Thank you! You have successfully subscribed to our artistic newsletter.', 'success');
      setNewsletterEmail('');
    }
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF8F0] to-[#FAF6F0] py-16 sm:py-24">
        {/* Background art accents */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-[#D9A066]/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#6B8E7D]/10 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFF8F0] border border-[#8B5E3C]/20 rounded-full text-[#8B5E3C] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>100% Handcrafted with Passion</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6.5xl font-bold text-[#2E2E2E] leading-[1.1] tracking-tight">
                Curating <span className="italic text-[#8B5E3C]">Soulful</span> Creations <br />
                <span className="text-[#8B5E3C]">for Your Space</span>
              </h1>
              <p className="text-base sm:text-lg text-[#2E2E2E]/80 font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Discover handcrafted pieces where every brushstroke tells a story. From ethereal resin waves to intricate mandala patterns and customized artisan gifts.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/shop"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#8B5E3C] text-[#FFF8F0] hover:bg-[#724C30] text-sm font-semibold rounded-xl shadow-lg transition-all duration-200 text-center flex items-center justify-center gap-2 group"
                >
                  <span>Explore Gallery</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/custom-order"
                  className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#8B5E3C] border border-[#8B5E3C]/30 hover:bg-[#FFF8F0]/50 text-sm font-semibold rounded-xl transition-colors duration-200 text-center"
                >
                  Request Custom Art
                </Link>
              </div>
            </div>

            {/* Featured Image Canvas Overlay */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-sm sm:max-w-md aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80"
                  alt="Sunset Glow Canvas Painting"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 text-white">
                  <span className="text-[10px] uppercase tracking-wider text-[#D9A066] font-bold">Featured Artwork</span>
                  <h4 className="font-serif text-base font-semibold">Sunset Glow Canvas</h4>
                  <p className="text-xs text-gray-300 font-light mt-1">Acrylic heavily-textured cotton canvas landscape</p>
                </div>
              </div>

              {/* Floating micro badges */}
              <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-lg border border-gray-50 flex items-center gap-2.5 animate-bounce">
                <div className="p-1.5 bg-[#6B8E7D]/10 text-[#6B8E7D] rounded-lg">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800">Original Art</p>
                  <span className="text-[10px] text-gray-400">Certificate Included</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES ROW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">Curated Collections</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-950">Shop by Category</h2>
          <div className="w-12 h-1 bg-[#8B5E3C] mx-auto rounded" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.slice(0, 6).map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="group relative h-48 sm:h-56 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-end bg-gray-100"
            >
              <img
                src={cat.image}
                alt={cat.name}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity" />
              <div className="relative p-4 text-center z-10">
                <h3 className="font-serif text-sm sm:text-base font-semibold text-white group-hover:text-[#D9A066] transition-colors">
                  {cat.name}
                </h3>
                <span className="text-[10px] text-gray-300 font-light flex items-center justify-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  View Items <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="text-center sm:text-left space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">Handpicked Specials</span>
            <h2 className="font-serif text-3xl font-bold text-gray-950">Featured Artworks</h2>
          </div>
          <Link
            to="/shop?filter=featured"
            className="text-sm font-semibold text-[#8B5E3C] hover:text-[#724C30] flex items-center gap-1 transition-colors shrink-0"
          >
            <span>See All Featured</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="bg-[#FFF8F0]/60 border-y border-[#8B5E3C]/5 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">Our Promise</span>
            <h2 className="font-serif text-3xl font-bold text-gray-950">Why Choose ArtCraft Store</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            
            <div className="text-center space-y-3">
              <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#8B5E3C] shadow-sm">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-base font-semibold text-gray-800">Handmade with Care</h4>
              <p className="text-xs text-gray-500 font-normal leading-relaxed">
                No molds or factories. Each creation is uniquely sculpted, glazed, and painted by hand.
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#8B5E3C] shadow-sm">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-base font-semibold text-gray-800">Unique Designs</h4>
              <p className="text-xs text-gray-500 font-normal leading-relaxed">
                We craft exclusive items that stand out. You will never find another exact twin of your piece.
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#8B5E3C] shadow-sm">
                <UserCheck className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-base font-semibold text-gray-800">Customizations</h4>
              <p className="text-xs text-gray-500 font-normal leading-relaxed">
                Whether resin sizes, color themes, or names, we custom tailor items to match your vibe.
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#8B5E3C] shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-base font-semibold text-gray-800">Safe Packaging</h4>
              <p className="text-xs text-gray-500 font-normal leading-relaxed">
                Art is fragile. We wrap each item in thick eco-friendly bubble layer and dense plywood crates.
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#8B5E3C] shadow-sm">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-base font-semibold text-gray-800">Fast Support</h4>
              <p className="text-xs text-gray-500 font-normal leading-relaxed">
                Chat directly with the artist on WhatsApp for help, custom order follow-ups, and support.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. BEST SELLERS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="text-center sm:text-left space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">Most Loved Crafts</span>
            <h2 className="font-serif text-3xl font-bold text-gray-950">Best Selling Products</h2>
          </div>
          <Link
            to="/shop?filter=bestsellers"
            className="text-sm font-semibold text-[#8B5E3C] hover:text-[#724C30] flex items-center gap-1 transition-colors shrink-0"
          >
            <span>See All Best Sellers</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {bestSellerProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. CALL TO ACTION - CUSTOM PORTRAITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#2E2E2E] rounded-3xl overflow-hidden relative shadow-xl">
          <div className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 opacity-30 lg:opacity-100">
            <img
              src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&auto=format&fit=crop&q=80"
              alt="Artistic gifting workshop"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {/* Dark gradient fade for text contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#2E2E2E] via-[#2E2E2E]/80 to-transparent hidden lg:block" />
          </div>

          <div className="relative z-10 max-w-2xl px-6 py-12 sm:py-16 lg:py-20 lg:pl-12 text-white space-y-6">
            <span className="text-xs font-bold text-[#D9A066] uppercase tracking-widest">Bespoke Design Service</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
              Looking for a Customized Portrait or Handcrafted Gift?
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed font-normal">
              Need a particular size, resin background, specific floral elements, or a hand-drawn couple portrait for a wedding milestone? Pitch your theme directly to us and let us create magic.
            </p>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Link
                to="/custom-order"
                className="w-full sm:w-auto px-6 py-3 bg-[#D9A066] hover:bg-[#c68e55] text-gray-900 text-sm font-semibold rounded-xl text-center shadow-lg transition-colors"
              >
                Request Custom Order
              </Link>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl text-center shadow-lg transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">Art Lovers Feedback</span>
          <h2 className="font-serif text-3xl font-bold text-gray-950">What Our Patrons Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#8B5E3C]/12 shadow-sm flex flex-col justify-between">
            <p className="text-sm text-gray-600 italic leading-relaxed font-normal">
              "The Sunset Glow Canvas painting is absolutely mesmerizing. The texture is so rich and thick—it adds incredible depth to our living room. It was packaged so safely in a wood frame too!"
            </p>
            <div className="flex items-center gap-3 mt-6">
              <div className="w-10 h-10 rounded-full bg-[#6B8E7D]/10 text-[#6B8E7D] flex items-center justify-center font-bold text-xs">
                SM
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800">Shalini Mishra</h4>
                <span className="text-[11px] text-gray-400">Verified Collector, Bangalore</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#8B5E3C]/12 shadow-sm flex flex-col justify-between">
            <p className="text-sm text-gray-600 italic leading-relaxed font-normal">
              "I commissioned an Ocean Wave resin name plate as a housewarming gift. The artist was incredibly communicative, sent progress images on WhatsApp, and the golden acrylic text looks exceptionally premium!"
            </p>
            <div className="flex items-center gap-3 mt-6">
              <div className="w-10 h-10 rounded-full bg-[#8B5E3C]/10 text-[#8B5E3C] flex items-center justify-center font-bold text-xs">
                RT
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800">Rohan Trivedi</h4>
                <span className="text-[11px] text-gray-400">Gift Buyer, Mumbai</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#8B5E3C]/12 shadow-sm flex flex-col justify-between">
            <p className="text-sm text-gray-600 italic leading-relaxed font-normal">
              "The crepe paper flower bouquet looks so realistic that everyone who visits tries to smell them! I love that I get to keep spring in my room permanently. Outstanding craftsmanship."
            </p>
            <div className="flex items-center gap-3 mt-6">
              <div className="w-10 h-10 rounded-full bg-[#D9A066]/10 text-[#D9A066] flex items-center justify-center font-bold text-xs">
                KP
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800">Kirti Patel</h4>
                <span className="text-[11px] text-gray-400">Home Decor Enthusiast, Delhi</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 8. INSTAGRAM GALLERY GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-1 mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">Join Our Creative Family</span>
          <h2 className="font-serif text-3xl font-bold text-gray-950">Follow Our Studio Journey</h2>
          <p className="text-xs text-gray-500 font-normal">See work-in-progress, clay modeling, and canvas sketches on Instagram @ArtCraftStudio</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="aspect-square rounded-xl overflow-hidden shadow-sm group relative">
            <img src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=500&auto=format&fit=crop&q=80" alt="Resin mixing" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Instagram className="text-white w-6 h-6" />
            </div>
          </div>
          <div className="aspect-square rounded-xl overflow-hidden shadow-sm group relative">
            <img src="https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&auto=format&fit=crop&q=80" alt="Crepe paper shaping" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Instagram className="text-white w-6 h-6" />
            </div>
          </div>
          <div className="aspect-square rounded-xl overflow-hidden shadow-sm group relative">
            <img src="https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=500&auto=format&fit=crop&q=80" alt="Brush stroke detail" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Instagram className="text-white w-6 h-6" />
            </div>
          </div>
          <div className="aspect-square rounded-xl overflow-hidden shadow-sm group relative">
            <img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500&auto=format&fit=crop&q=80" alt="Clay potter wheel" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Instagram className="text-white w-6 h-6" />
            </div>
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER SUBSCRIPTION */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-[#FFF8F0] border border-[#8B5E3C]/10 rounded-2xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-[#8B5E3C]/5 blur-xl"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-[#6B8E7D]/5 blur-xl"></div>

          <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#8B5E3C] shadow-sm mb-2">
            <Mail className="w-5 h-5" />
          </div>

          <h3 className="font-serif text-2xl font-bold text-gray-900">Get 10% Off Your First Order</h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto font-normal leading-relaxed">
            Subscribe to receive priority launches of new canvas sketches, custom coupon codes, and guides on how we pack fragile resin frames!
          </p>

          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 pt-2">
            <input
              type="email"
              placeholder="Your email address"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] focus:border-[#8B5E3C] bg-white text-gray-800"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#8B5E3C] text-[#FFF8F0] hover:bg-[#724C30] text-sm font-semibold rounded-xl shadow-md transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </div>
  );
};
