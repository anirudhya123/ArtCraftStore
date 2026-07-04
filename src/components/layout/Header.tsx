import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { ShoppingBag, Heart, User, Search, Menu, X, Settings, LogOut, ChevronDown } from 'lucide-react';

export const Header: React.FC = () => {
  const { cart, wishlist, currentUser, logout } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-[#8B5E3C] font-bold tracking-widest' : 'text-gray-600 hover:text-[#8B5E3C] tracking-widest';
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FFF8F0]/85 backdrop-blur-md border-b border-[#8B5E3C]/15 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-600 hover:text-[#8B5E3C] focus:outline-none p-1"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 select-none shrink-0">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#8B5E3C]">
              ArtCraft<span className="font-light italic text-[#D9A066]">Store</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8 text-[11px] uppercase tracking-widest font-bold">
            <Link to="/" className={`transition-colors ${isActive('/')}`}>Home</Link>
            <Link to="/shop" className={`transition-colors ${isActive('/shop')}`}>Shop</Link>
            <Link to="/categories" className={`transition-colors ${isActive('/categories')}`}>Categories</Link>
            <Link to="/custom-order" className={`transition-colors ${isActive('/custom-order')}`}>Custom Order</Link>
            <Link to="/about" className={`transition-colors ${isActive('/about')}`}>About</Link>
            <Link to="/contact" className={`transition-colors ${isActive('/contact')}`}>Contact</Link>
          </nav>

          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="hidden sm:flex relative items-center max-w-xs w-full lg:max-w-sm">
            <input
              type="text"
              placeholder="Search unique art..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FFF8F0] border border-[#8B5E3C]/20 rounded-full py-1.5 pl-4 pr-10 text-xs focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] focus:border-[#8B5E3C] text-gray-800 placeholder-gray-400"
            />
            <button type="submit" className="absolute right-3 text-gray-400 hover:text-[#8B5E3C] transition-colors">
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Icon Controls */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Mobile Search Button (visible on tiny mobile widths) */}
            <Link to="/shop" className="sm:hidden text-gray-600 hover:text-[#8B5E3C] transition-colors p-1">
              <Search className="w-5 h-5" />
            </Link>

            {/* Wishlist */}
            <Link to="/wishlist" className="relative text-gray-600 hover:text-[#8B5E3C] transition-colors p-1">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative text-gray-600 hover:text-[#8B5E3C] transition-colors p-1">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#6B8E7D] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Profile / Dashboard dropdown */}
            <div className="relative">
              {currentUser ? (
                <div className="flex items-center">
                  <button
                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                    className="flex items-center gap-1 text-gray-700 hover:text-[#8B5E3C] text-xs font-medium focus:outline-none p-1"
                  >
                    <User className="w-5 h-5" />
                    <span className="hidden lg:inline">{currentUser.name.split(' ')[0]}</span>
                    <ChevronDown className="w-3 h-3 hidden lg:inline" />
                  </button>
                  
                  {isUserDropdownOpen && (
                    <div className="absolute right-0 mt-32 w-48 bg-white border border-gray-100 rounded-lg shadow-xl py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-xs text-gray-400 font-normal">Signed in as</p>
                        <p className="text-sm font-semibold text-gray-800 truncate">{currentUser.name}</p>
                      </div>

                      {currentUser.role === 'admin' ? (
                        <Link
                          to="/admin"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-[#FFF8F0] hover:text-[#8B5E3C] transition-colors"
                        >
                          <Settings className="w-4 h-4" />
                          Admin Panel
                        </Link>
                      ) : (
                        <Link
                          to="/dashboard"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-[#FFF8F0] hover:text-[#8B5E3C] transition-colors"
                        >
                          <User className="w-4 h-4" />
                          My Dashboard
                        </Link>
                      )}
                      
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50/50 transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        Log Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="text-gray-600 hover:text-[#8B5E3C] transition-colors p-1" title="Login">
                  <User className="w-5 h-5" />
                </Link>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#FAF6F0] border-b border-gray-200 py-4 px-6 space-y-4">
          <nav className="flex flex-col space-y-3 font-medium text-base">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={isActive('/')}
            >
              Home
            </Link>
            <Link
              to="/shop"
              onClick={() => setIsMobileMenuOpen(false)}
              className={isActive('/shop')}
            >
              Shop
            </Link>
            <Link
              to="/categories"
              onClick={() => setIsMobileMenuOpen(false)}
              className={isActive('/categories')}
            >
              Categories
            </Link>
            <Link
              to="/custom-order"
              onClick={() => setIsMobileMenuOpen(false)}
              className={isActive('/custom-order')}
            >
              Custom Order
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={isActive('/about')}
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className={isActive('/contact')}
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
