import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';
import { EmptyState } from '../components/common/EmptyState';
import { ShoppingCart, Heart, Star, Truck, Calendar, RefreshCcw, ShieldCheck, ChevronRight, Package, Grid } from 'lucide-react';

export const ProductDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, isInWishlist } = useStore();

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [qty, setQty] = useState(1);

  // Find product
  const product = useMemo(() => {
    return products.find((p) => p.slug === slug);
  }, [products, slug]);

  // Reset indices on slug change
  useEffect(() => {
    setActiveImgIdx(0);
    setQty(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!product) {
    return (
      <div className="py-20">
        <EmptyState
          icon={Grid}
          title="Masterpiece Not Found"
          description="The handcrafted creation you are looking for does not exist or has been archived from our catalog."
          actionLabel="Back to Shop"
          actionPath="/shop"
        />
      </div>
    );
  }

  const isFav = isInWishlist(product.id);
  const hasDiscount = !!product.discountPrice;
  const currentPrice = product.discountPrice || product.price;

  // Find 4 related products from the same category, excluding the current one
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleQtyChange = (val: number) => {
    if (val < 1) return;
    if (val > product.stock) return;
    setQty(val);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-400 font-medium mb-8">
        <Link to="/" className="hover:text-[#8B5E3C] transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/shop" className="hover:text-[#8B5E3C] transition-colors">Shop</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/category/${product.category.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-[#8B5E3C] transition-colors">{product.category}</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-gray-600 truncate">{product.name}</span>
      </nav>

      {/* Main product card container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        
        {/* Left column: Images gallery */}
        <div className="lg:col-span-6 space-y-4">
          {/* Main frame */}
          <div className="aspect-square bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm relative group">
            {hasDiscount && (
              <span className="absolute top-4 left-4 z-10 bg-[#6B8E7D] text-white text-[11px] font-bold px-2.5 py-1 rounded shadow-md">
                SAVE ₹{product.price - product.discountPrice!}
              </span>
            )}
            <img
              src={product.images[activeImgIdx]}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Thumbnails row */}
          {product.images.length > 1 && (
            <div className="flex gap-3 justify-center overflow-x-auto py-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIdx(idx)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 shrink-0 ${
                    idx === activeImgIdx ? 'border-[#8B5E3C] shadow-sm' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right column: Content information */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-gray-400">
              {product.category}
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              {product.name}
            </h1>

            {/* Rating summary */}
            <div className="flex items-center gap-2">
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-gray-500">
                {product.rating} / 5.0 (Collector Verified)
              </span>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="py-4 border-y border-gray-100 flex items-center gap-4">
            {hasDiscount ? (
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-[#8B5E3C]">₹{product.discountPrice}</span>
                <span className="text-sm text-gray-400 line-through font-normal">M.R.P. ₹{product.price}</span>
                <span className="text-xs bg-[#6B8E7D]/10 text-[#6B8E7D] font-bold px-2 py-0.5 rounded">
                  {Math.round(((product.price - product.discountPrice!) / product.price) * 100)}% OFF
                </span>
              </div>
            ) : (
              <span className="text-3xl font-bold text-[#8B5E3C]">₹{product.price}</span>
            )}
          </div>

          {/* Main description details */}
          <div className="space-y-4 text-sm leading-relaxed text-gray-600 font-normal">
            <p>{product.description}</p>
            <div className="bg-[#FFF8F0] p-4 rounded-xl border border-[#8B5E3C]/10 text-xs italic text-[#8B5E3C]">
              <strong>✨ Artisanal Note:</strong> Because this is an entirely hand-crafted creation, minor organic inconsistencies in clay thickness, resin lacing patterns, and exact brushstrokes are perfectly natural, making your purchased piece truly one-of-a-kind.
            </div>
          </div>

          {/* Specifications list table */}
          <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
            <div className="grid grid-cols-2 text-xs border-b border-gray-100 bg-gray-50 p-3">
              <span className="font-semibold text-gray-400 uppercase tracking-wider">Property</span>
              <span className="font-semibold text-gray-400 uppercase tracking-wider">Specifications</span>
            </div>
            <div className="grid grid-cols-2 text-xs p-3 border-b border-gray-50">
              <span className="text-gray-500">Dimensions / Size:</span>
              <span className="font-semibold text-gray-800">{product.size}</span>
            </div>
            <div className="grid grid-cols-2 text-xs p-3 border-b border-gray-50">
              <span className="text-gray-500">Base Materials:</span>
              <span className="font-semibold text-gray-800">{product.material}</span>
            </div>
            <div className="grid grid-cols-2 text-xs p-3 border-b border-gray-50">
              <span className="text-gray-500">Color Palette:</span>
              <span className="font-semibold text-gray-800">{product.color}</span>
            </div>
            <div className="grid grid-cols-2 text-xs p-3">
              <span className="text-gray-500">Inventory Stock:</span>
              <span
                className={`font-semibold ${
                  product.stock > 0 ? 'text-[#6B8E7D]' : 'text-red-500'
                }`}
              >
                {product.stock > 0 ? `${product.stock} items available` : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* Quantity Selector and Action Buttons */}
          {product.stock > 0 ? (
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Quantity:</span>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                  <button
                    onClick={() => handleQtyChange(qty - 1)}
                    disabled={qty <= 1}
                    className="px-3 py-1.5 hover:bg-gray-50 text-gray-600 disabled:text-gray-300 font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 text-xs font-semibold text-gray-800 bg-gray-50/50 w-10 text-center">
                    {qty}
                  </span>
                  <button
                    onClick={() => handleQtyChange(qty + 1)}
                    disabled={qty >= product.stock}
                    className="px-3 py-1.5 hover:bg-gray-50 text-gray-600 disabled:text-gray-300 font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => addToCart(product, qty)}
                  className="flex-1 bg-[#8B5E3C] hover:bg-[#724C30] text-white py-3.5 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 bg-[#2E2E2E] hover:bg-[#1f1f1f] text-white py-3.5 px-6 rounded-xl font-semibold text-sm flex items-center justify-center text-center shadow-lg transition-colors"
                >
                  Buy Masterpiece Now
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3.5 rounded-xl border flex items-center justify-center transition-colors shadow-sm ${
                    isFav
                      ? 'border-red-200 bg-red-50 text-red-500 hover:bg-red-100'
                      : 'border-gray-200 bg-white text-gray-500 hover:text-red-500'
                  }`}
                  title={isFav ? 'Remove from Wishlist' : 'Add to Wishlist'}
                >
                  <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-red-50 border border-red-200/50 rounded-xl text-red-600 font-semibold text-sm text-center">
              This handcrafted item has been sold out. Request a custom recreation below or browse related art.
            </div>
          )}

          {/* Delivery & Protection Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-100 text-[11px] text-gray-500">
            <div className="flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-[#8B5E3C] shrink-0" />
              <div>
                <p className="font-bold text-gray-700 leading-none mb-0.5">Custom Safe Delivery</p>
                <span className="font-normal leading-normal">Packed in dual wooden crates. Insured logistics.</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#8B5E3C] shrink-0" />
              <div>
                <p className="font-bold text-gray-700 leading-none mb-0.5">Secure Checkout</p>
                <span className="font-normal leading-normal">Fully encrypted transaction gateways &amp; COD available.</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <RefreshCcw className="w-4 h-4 text-[#8B5E3C] shrink-0" />
              <div>
                <p className="font-bold text-gray-700 leading-none mb-0.5">7-Day Transit Return</p>
                <span className="font-normal leading-normal">Worry-free replacement if artwork sustains transit damage.</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-10 border-t border-gray-100 space-y-8">
          <div className="text-center sm:text-left space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">More to Explore</span>
            <h2 className="font-serif text-2xl font-bold text-gray-950">Related Masterpieces</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
