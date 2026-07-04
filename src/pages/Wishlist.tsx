import React from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';
import { EmptyState } from '../components/common/EmptyState';
import { Heart, Grid } from 'lucide-react';

export const Wishlist: React.FC = () => {
  const { wishlist, products } = useStore();

  // Find actual products favorited
  const favoriteProducts = products.filter((p) => wishlist.includes(p.id));

  if (favoriteProducts.length === 0) {
    return (
      <div className="py-16">
        <EmptyState
          icon={Heart}
          title="Your Wishlist is Empty"
          description="Keep track of paintings and custom resin frames you love. Simply tap the heart icon on any artwork to save it here!"
          actionLabel="Explore Gallery"
          actionPath="/shop"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Title */}
      <div className="text-center sm:text-left space-y-1">
        <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">Saved Curations</span>
        <h1 className="font-serif text-3xl font-bold text-gray-950">Your Wishlist ({favoriteProducts.length} items)</h1>
        <p className="text-xs text-gray-400 font-normal">Review these handmade creations or click Add to Cart to bring them home.</p>
      </div>

      {/* Grid of Wishlisted Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {favoriteProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};
