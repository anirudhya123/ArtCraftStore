import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';
import { Heart, ShoppingCart, Eye, Star, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const fav = isInWishlist(product.id);

  const priceToDisplay = product.discountPrice || product.price;
  const hasDiscount = !!product.discountPrice;

  return (
    <>
      <div className="group relative bg-white rounded-2xl shadow-sm hover:shadow-md border border-[#8B5E3C]/12 transition-all duration-300 flex flex-col h-full overflow-hidden">
        {/* Badges & Overlay Actions */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {hasDiscount && (
            <span className="bg-[#6B8E7D] text-white text-[10px] font-bold px-2 py-0.5 rounded">
              SAVE ₹{product.price - product.discountPrice!}
            </span>
          )}
          {product.stock <= 0 ? (
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">
              OUT OF STOCK
            </span>
          ) : product.stock <= 3 ? (
            <span className="bg-[#D9A066] text-white text-[10px] font-bold px-2 py-0.5 rounded">
              ONLY {product.stock} LEFT
            </span>
          ) : null}
        </div>

        {/* Favorite Button Overlay */}
        <button
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full shadow-sm transition-transform duration-200 hover:scale-115 ${
            fav ? 'bg-red-50 text-red-500' : 'bg-white/80 text-gray-500 hover:text-red-500'
          }`}
          aria-label={fav ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
        </button>

        {/* Image Frame */}
        <div className="relative aspect-square overflow-hidden bg-gray-50 shrink-0">
          <Link to={`/product/${product.slug}`} className="block w-full h-full">
            <img
              src={product.images[0]}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>

          {/* Quick View Button (Shows on desktop hover) */}
          <div className="absolute inset-0 bg-[#2E2E2E]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
            <button
              onClick={() => setIsQuickViewOpen(true)}
              className="bg-white/95 text-gray-800 p-2.5 rounded-full hover:bg-[#8B5E3C] hover:text-white transition-colors duration-200 shadow-md transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300"
              title="Quick View"
            >
              <Eye className="w-4 h-4" />
            </button>
            {product.stock > 0 && (
              <button
                onClick={() => addToCart(product, 1)}
                className="bg-white/95 text-gray-800 p-2.5 rounded-full hover:bg-[#8B5E3C] hover:text-white transition-colors duration-200 shadow-md transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 delay-75"
                title="Add to Cart"
              >
                <ShoppingCart className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Card Metadata */}
        <div className="p-4 flex flex-col flex-1">
          <span className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-1">
            {product.category}
          </span>
          <Link to={`/product/${product.slug}`} className="block mb-2">
            <h4 className="font-serif text-base font-semibold text-[#2E2E2E] hover:text-[#8B5E3C] line-clamp-1 transition-colors">
              {product.name}
            </h4>
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-400 font-medium">{product.rating}</span>
          </div>

          <p className="text-xs text-gray-400 line-clamp-2 mb-4 flex-1">
            {product.shortDescription}
          </p>

          {/* Price & Cart Actions */}
          <div className="flex items-center justify-between gap-2 mt-auto pt-3 border-t border-gray-50">
            <div className="flex flex-col">
              {hasDiscount ? (
                <div className="flex items-baseline gap-1.5">
                  <span className="text-base font-bold text-[#8B5E3C]">₹{product.discountPrice}</span>
                  <span className="text-xs text-gray-400 line-through">₹{product.price}</span>
                </div>
              ) : (
                <span className="text-base font-bold text-[#8B5E3C]">₹{product.price}</span>
              )}
            </div>

            <button
              onClick={() => addToCart(product, 1)}
              disabled={product.stock <= 0}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                product.stock <= 0
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-[#FFF8F0] text-[#8B5E3C] border border-[#8B5E3C]/20 hover:bg-[#8B5E3C] hover:text-white hover:border-transparent'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick View Modal Overlay */}
      <AnimatePresence>
        {isQuickViewOpen && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQuickViewOpen(false)}
              className="absolute inset-0 bg-[#2E2E2E]/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsQuickViewOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors z-20"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Images Preview Section */}
                <div className="p-6 bg-gray-55 flex flex-col gap-3 justify-center">
                  <div className="aspect-square w-full rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
                    <img
                      src={product.images[activeImageIdx]}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {product.images.length > 1 && (
                    <div className="flex gap-2 justify-center">
                      {product.images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveImageIdx(idx)}
                          className={`w-14 h-14 rounded-lg overflow-hidden border-2 ${
                            idx === activeImageIdx ? 'border-[#8B5E3C]' : 'border-gray-200'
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

                {/* Details Section */}
                <div className="p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-gray-400">
                      {product.category}
                    </span>
                    <h2 className="font-serif text-2xl font-bold text-gray-800 mt-1 mb-2">
                      {product.name}
                    </h2>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-4">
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
                      <span className="text-xs text-gray-500 font-medium">({product.rating} / 5.0)</span>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                      {hasDiscount ? (
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-[#8B5E3C]">₹{product.discountPrice}</span>
                          <span className="text-sm text-gray-400 line-through">₹{product.price}</span>
                          <span className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded font-bold">
                            ₹{product.price - product.discountPrice!} OFF
                          </span>
                        </div>
                      ) : (
                        <span className="text-2xl font-bold text-[#8B5E3C]">₹{product.price}</span>
                      )}
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed font-normal mb-5">
                      {product.description}
                    </p>

                    {/* Specifications list */}
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-gray-600 bg-[#FFF8F0]/50 p-4 rounded-xl border border-[#8B5E3C]/10 mb-6">
                      <div>
                        <span className="text-gray-400">Size:</span> <span className="font-semibold text-gray-700">{product.size}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Material:</span> <span className="font-semibold text-gray-700">{product.material}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Color/Theme:</span> <span className="font-semibold text-gray-700">{product.color}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Availability:</span>{' '}
                        <span className={`font-semibold ${product.stock > 0 ? 'text-[#6B8E7D]' : 'text-red-500'}`}>
                          {product.stock > 0 ? `${product.stock} left in stock` : 'Out of Stock'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        addToCart(product, 1);
                        setIsQuickViewOpen(false);
                      }}
                      disabled={product.stock <= 0}
                      className="flex-1 bg-[#8B5E3C] text-white py-3 px-6 rounded-xl hover:bg-[#724C30] text-sm font-semibold transition-colors duration-200 flex items-center justify-center gap-2 shadow-md disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed disabled:shadow-none"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Shopping Cart
                    </button>
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={() => setIsQuickViewOpen(false)}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-xl text-sm font-semibold transition-colors duration-200 flex items-center justify-center"
                    >
                      Full Details
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
