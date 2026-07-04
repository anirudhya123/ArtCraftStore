import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, PlusCircle, FolderHeart, Package, MessageSquare, ArrowLeft, LogOut } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const AdminSidebar: React.FC = () => {
  const { logout } = useStore();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-150 ${
      isActive
        ? 'bg-[#8B5E3C] text-white shadow-md'
        : 'text-gray-600 hover:bg-[#FFF8F0] hover:text-[#8B5E3C]'
    }`;

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col shrink-0 h-full">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-gray-100 bg-[#FAF6F0]/20">
        <Link to="/" className="flex items-center gap-1.5">
          <span className="font-serif text-lg font-bold text-[#8B5E3C]">
            ArtCraft<span className="text-xs text-gray-400 font-sans ml-1 uppercase">Admin</span>
          </span>
        </Link>
      </div>

      {/* Nav List */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        <NavLink to="/admin" end className={linkClass}>
          <LayoutDashboard className="w-4 h-4" />
          <span>Dashboard Overview</span>
        </NavLink>

        <NavLink to="/admin/products" end className={linkClass}>
          <Package className="w-4 h-4" />
          <span>Manage Products</span>
        </NavLink>

        <NavLink to="/admin/products/add" className={linkClass}>
          <PlusCircle className="w-4 h-4" />
          <span>Add New Product</span>
        </NavLink>

        <NavLink to="/admin/categories" className={linkClass}>
          <FolderHeart className="w-4 h-4" />
          <span>Manage Categories</span>
        </NavLink>

        <NavLink to="/admin/orders" className={linkClass}>
          <ShoppingCart className="w-4 h-4" />
          <span>Sales Orders</span>
        </NavLink>

        <NavLink to="/admin/custom-requests" className={linkClass}>
          <MessageSquare className="w-4 h-4" />
          <span>Custom Requests</span>
        </NavLink>
      </nav>

      {/* Sidebar Footer links */}
      <div className="p-4 border-t border-gray-50 flex flex-col gap-2">
        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Main Site</span>
        </Link>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-red-600 hover:bg-red-50 transition-colors text-left w-full"
        >
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};
