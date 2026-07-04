import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';
import { EmptyState } from '../components/common/EmptyState';
import { Grid, ChevronLeft } from 'lucide-react';

export const CategoryProducts: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products, categories } = useStore();

  // Find category detail
  const category = useMemo(() => {
    return categories.find((c) => c.slug === slug);
  }, [categories, slug]);

  // Find matching products
  const categoryProducts = useMemo(() => {
    if (!category) return [];
    return products.filter((p) => p.category.toLowerCase() === category.name.toLowerCase());
  }, [products, category]);

  if (!category) {
    return (
      <div className="py-16">
        <EmptyState
          icon={Grid}
          title="Department Not Found"
          description="The department you are trying to browse does not exist or has been removed."
          actionLabel="View All Departments"
          actionPath="/categories"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Back button */}
      <Link
        to="/categories"
        className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-[#8B5E3C] transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back to All Departments</span>
      </Link>

      {/* Category Header Banner block */}
      <div className="relative bg-[#2E2E2E] rounded-2xl overflow-hidden h-64 sm:h-80 flex items-center shadow-md">
        <img
          src={category.image}
          alt={category.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        
        <div className="relative z-10 max-w-2xl p-6 sm:p-10 lg:p-12 text-white space-y-3">
          <span className="text-xs font-bold text-[#D9A066] uppercase tracking-widest">Handmade Specialties</span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold">{category.name}</h1>
          <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">{category.description}</p>
        </div>
      </div>

      {/* Products Row Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <h2 className="font-serif text-xl font-bold text-gray-800">Available Creations ({categoryProducts.length})</h2>
          <Link to="/shop" className="text-xs font-bold text-[#8B5E3C] hover:underline">
            Refine with Filters
          </Link>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Grid}
            title="Gallery Currently Empty"
            description="Our artists are working hard at their potter wheels and easels! No products are currently listed in this category."
            actionLabel="Request Custom Art"
            actionPath="/custom-order"
          />
        )}
      </div>

    </div>
  );
};
