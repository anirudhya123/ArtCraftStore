import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';
import { EmptyState } from '../components/common/EmptyState';
import { SlidersHorizontal, Search, Heart, ShoppingBag, Grid, RefreshCw } from 'lucide-react';

export const Shop: React.FC = () => {
  const { products, categories } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  // --- Filter states ---
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priceRange, setPriceRange] = useState<number>(5000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('newest');

  // Handle URL Search Query and specific URL Filters
  useEffect(() => {
    const searchParam = searchParams.get('search');
    if (searchParam) {
      setSearchQuery(searchParam);
    }

    const filterParam = searchParams.get('filter');
    if (filterParam === 'featured') {
      // Show all, but can be a feature filter
      setSortBy('rating');
    } else if (filterParam === 'bestsellers') {
      setSortBy('popular');
    }

    const catParam = searchParams.get('category');
    if (catParam) {
      const foundCat = categories.find(c => c.slug === catParam);
      if (foundCat) {
        setSelectedCategory(foundCat.name);
      }
    }
  }, [searchParams, categories]);

  // Clean all filters
  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setPriceRange(5000);
    setInStockOnly(false);
    setSortBy('newest');
    setSearchParams({});
  };

  // --- Filter and Sort Core Logic ---
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category Filter
        if (selectedCategory !== 'All' && p.category !== selectedCategory) {
          return false;
        }

        // Search Filter
        if (
          searchQuery.trim() &&
          !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !p.category.toLowerCase().includes(searchQuery.toLowerCase())
        ) {
          return false;
        }

        // Price Filter
        const activePrice = p.discountPrice || p.price;
        if (activePrice > priceRange) {
          return false;
        }

        // Stock Filter
        if (inStockOnly && p.stock <= 0) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        const priceA = a.discountPrice || a.price;
        const priceB = b.discountPrice || b.price;

        if (sortBy === 'price-low') {
          return priceA - priceB;
        }
        if (sortBy === 'price-high') {
          return priceB - priceA;
        }
        if (sortBy === 'rating') {
          return b.rating - a.rating;
        }
        if (sortBy === 'popular') {
          return b.isBestSeller === a.isBestSeller ? 0 : b.isBestSeller ? 1 : -1;
        }
        // Default: 'newest' (using ISO dates)
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [products, selectedCategory, searchQuery, priceRange, inStockOnly, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Banner / Title Header */}
      <div className="text-center space-y-2 mb-10">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-gray-950">Artisan Exhibition</h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto">
          Explore a vast gallery of bespoke handmade products carefully packaged to elevate your space or celebrate milestones.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* SIDEBAR FILTERS (Left Column) */}
        <div className="lg:col-span-1 space-y-6 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm h-fit">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="font-serif font-bold text-gray-800 flex items-center gap-2 text-base">
              <SlidersHorizontal className="w-4 h-4 text-[#8B5E3C]" />
              <span>Filters</span>
            </h3>
            <button
              onClick={resetFilters}
              className="text-xs text-gray-400 hover:text-[#8B5E3C] flex items-center gap-1 transition-colors font-semibold"
            >
              <RefreshCw className="w-3 h-3" />
              Reset All
            </button>
          </div>

          {/* Search bar inside sidebar */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Search Keyword</label>
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Paintings, resin, paper..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FFF8F0]/50 border border-gray-200 rounded-lg py-2 pl-3 pr-9 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] focus:border-[#8B5E3C]"
              />
              <Search className="w-3.5 h-3.5 absolute right-3 text-gray-400" />
            </div>
          </div>

          {/* Categories select list */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Product Categories</label>
            <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto pr-1">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  selectedCategory === 'All'
                    ? 'bg-[#FFF8F0] text-[#8B5E3C]'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                All Categories ({products.length})
              </button>
              {categories.map((cat) => {
                const count = products.filter((p) => p.category === cat.name).length;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                      selectedCategory === cat.name
                        ? 'bg-[#FFF8F0] text-[#8B5E3C]'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] bg-gray-100 text-gray-400 px-1.5 py-0.5 rounded-full">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Max Price</label>
              <span className="text-xs font-bold text-[#8B5E3C]">₹{priceRange}</span>
            </div>
            <input
              type="range"
              min="300"
              max="5000"
              step="100"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-[#8B5E3C] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400">
              <span>₹300</span>
              <span>₹5,000</span>
            </div>
          </div>

          {/* Availability Checkbox */}
          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded border-gray-300 text-[#8B5E3C] focus:ring-[#8B5E3C] w-4 h-4 cursor-pointer accent-[#8B5E3C]"
              />
              <span className="text-xs font-medium text-gray-700">In Stock Items Only</span>
            </label>
          </div>

        </div>

        {/* PRODUCTS DIRECTORY & SORTING (Right Columns) */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Top Controls: Total counts & Sorting dropdown */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-sm">
            <div className="text-gray-500 text-xs sm:text-sm">
              Showing <span className="font-semibold text-[#8B5E3C]">{filteredProducts.length}</span> of{' '}
              <span className="font-semibold text-gray-800">{products.length}</span> artworks
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider shrink-0">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#FAF6F0] border border-gray-200 rounded-lg text-xs px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] font-semibold text-gray-700"
              >
                <option value="newest">Newest Launch</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Customer Rated</option>
                <option value="popular">Studio Best Sellers</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Grid}
              title="No Masterpieces Found"
              description="We couldn't find any handmade items matching your active combination of categories, keyword search, or price limits. Try resetting filters."
              actionLabel="Show All Products"
              actionPath="/shop"
            />
          )}

        </div>

      </div>

    </div>
  );
};
