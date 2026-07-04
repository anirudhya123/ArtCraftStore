import React from 'react';
import { Sparkles, HeartHandshake, ShieldCheck, Award, Smile } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. Brand Story Header section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF8F0] to-[#FAF6F0] py-16 sm:py-20">
        <div className="absolute top-1/2 left-10 w-64 h-64 bg-[#D9A066]/10 blur-3xl rounded-full" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C] flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Since 2019</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
            Crafting Stories for Your Beautiful Space
          </h1>
          <div className="w-12 h-1 bg-[#8B5E3C] mx-auto rounded" />
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto font-normal">
            At ArtCraft Store, we believe that your home is a blank canvas. It deserves objects with deep organic roots, rich tactile textures, and classical human touches.
          </p>
        </div>
      </section>

      {/* 2. Visual Story Breakdown block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">The Genesis</span>
          <h2 className="font-serif text-3xl font-bold text-gray-950">How Our Studio Began</h2>
          <div className="space-y-4 text-sm text-gray-600 leading-relaxed font-normal">
            <p>
              ArtCraft Store was born out of a dusty home garage in New Delhi. Frustrated by the rise of flat, mass-produced digital prints and injection-molded plastic decor that looked identical in every home, our founder Anirudh set out with a simple goal: to restore texture and humanity to domestic spaces.
            </p>
            <p>
              What started as an amateur collection of hand-dotted Mandalas on scrap plywood quickly attracted attention. Today, we collaborate with local clay potters, paper-quilling grandmas, and classical charcoal artists to exhibit exclusive handmade collections, shipped safely across the nation in our signature wooden crates.
            </p>
          </div>
        </div>

        {/* Brand visual collage frame */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500"
              alt="Artisan workspace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden shadow-sm transform translate-y-6">
            <img
              src="https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500"
              alt="Paper flower crafting"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Our Materials focus card */}
      <section className="bg-[#FFF8F0]/50 border-y border-[#8B5E3C]/5 py-16 mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">Zero-Toxic Policy</span>
            <h2 className="font-serif text-3xl font-bold text-gray-950">Earthy, Natural Raw Materials</h2>
            <p className="text-xs text-gray-400 font-normal">Every element of our craft is selected for maximum lifespan and zero ecological footprints.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3">
              <h4 className="font-serif text-lg font-bold text-gray-800">Organic Wood &amp; Clay</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-normal">
                We source legal, seasonal teak and birch plywood from certified sustainable forests, combined with fine alluvial riverbed silt terracotta clay.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3">
              <h4 className="font-serif text-lg font-bold text-gray-800">Pure Epoxy Resins</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-normal">
                Our high-gloss pours utilize premium, non-yellowing, zero-VOC food-grade epoxy resin that keeps preserved botanicals secure without odor.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3">
              <h4 className="font-serif text-lg font-bold text-gray-800">Acid-Free Cotton Rag</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-normal">
                Greeting cards and sketches are created using 300gsm deckle-edged recycled cotton rag paper, securing details against moisture degradation.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Meet the Artist Profiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">Creative Minds</span>
          <h2 className="font-serif text-3xl font-bold text-gray-950">Meet the Studio Artists</h2>
          <p className="text-xs text-gray-400 font-normal">The dreamers shaping raw fibers, pigments, and liquids into your household centerpieces.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col sm:flex-row gap-6 items-center">
            <div className="w-24 h-24 rounded-full bg-[#FFF8F0] overflow-hidden shrink-0 border-2 border-[#8B5E3C]/20 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=300"
                alt="Lead Artist Anirudh"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <h4 className="font-serif text-lg font-bold text-gray-800 leading-none">Anirudh Yadav</h4>
              <span className="text-[10px] text-[#8B5E3C] uppercase font-bold tracking-widest">Founder &amp; Heavy-Texture Acrylic Painter</span>
              <p className="text-xs text-gray-500 leading-relaxed font-normal">
                Spends his days layering thick mountain vistas and mixing golden-hour acrylic tones on heavy cotton canvases.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col sm:flex-row gap-6 items-center">
            <div className="w-24 h-24 rounded-full bg-[#FFF8F0] overflow-hidden shrink-0 border-2 border-[#8B5E3C]/20 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=300"
                alt="Resin specialist Priya"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <h4 className="font-serif text-lg font-bold text-gray-800 leading-none">Priya Sharma</h4>
              <span className="text-[10px] text-[#8B5E3C] uppercase font-bold tracking-widest">Co-Founder &amp; Epoxy Resin Specialist</span>
              <p className="text-xs text-gray-500 leading-relaxed font-normal">
                Master of the high-clarity casting technique, lacing ocean wave lacing effects and pressing spring-buds inside teak wood nameplates.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
