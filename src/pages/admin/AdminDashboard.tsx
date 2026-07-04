import React, { useMemo } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { AdminTopbar } from '../../components/admin/AdminTopbar';

export const AdminDashboard: React.FC = () => {
  const location = useLocation();

  // Compute a beautiful page title based on active admin path
  const pageTitle = useMemo(() => {
    const path = location.pathname;
    if (path === '/admin') return 'Studio Operations Control';
    if (path.startsWith('/admin/products/add')) return 'Exhibit New Masterpiece';
    if (path.startsWith('/admin/products/edit')) return 'Update Artwork details';
    if (path.startsWith('/admin/products')) return 'Artwork Portfolio Catalog';
    if (path.startsWith('/admin/categories')) return 'Specialty Department Folders';
    if (path.startsWith('/admin/orders')) return 'Consumer Sales Orders Pipeline';
    if (path.startsWith('/admin/custom-requests')) return 'Custom Commissions Backlog';
    return 'ArtCraft Store Administrative Center';
  }, [location.pathname]);

  return (
    <div className="flex h-screen bg-gray-50/50 overflow-hidden font-sans">
      
      {/* 1. Left Persistent Navigation Sidebar */}
      <AdminSidebar />

      {/* 2. Right Side Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Dynamic Topbar */}
        <AdminTopbar title={pageTitle} />

        {/* Scrollable Workspace Body */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  );
};
export default AdminDashboard;
