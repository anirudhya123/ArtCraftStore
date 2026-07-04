import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './components/common/ProtectedRoute';

// Buyer / Public Pages
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { Categories } from './pages/Categories';
import { CategoryProducts } from './pages/CategoryProducts';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Wishlist } from './pages/Wishlist';
import { CustomOrder } from './pages/CustomOrder';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { OrderSuccess } from './pages/OrderSuccess';

// Legal Policy Pages
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsAndConditions } from './pages/TermsAndConditions';
import { ReturnPolicy } from './pages/ReturnPolicy';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminOverview } from './pages/admin/AdminOverview';
import { AdminProducts } from './pages/admin/AdminProducts';
import { AdminProductForm } from './pages/admin/AdminProductForm';
import { AdminCategories } from './pages/admin/AdminCategories';
import { AdminOrders } from './pages/admin/AdminOrders';
import { AdminCustomRequests } from './pages/admin/AdminCustomRequests';

// 404 Not Found Page Component
const NotFound: React.FC = () => (
  <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
    <div className="text-8xl font-serif font-extrabold text-[#8B5E3C] animate-pulse">404</div>
    <div className="space-y-1.5">
      <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">Masterpiece Disappeared</h1>
      <p className="text-xs sm:text-sm text-gray-500 font-normal leading-relaxed max-w-sm mx-auto">
        We could not locate this page or artwork segment in our studio collection. It may have been acquired by another collector!
      </p>
    </div>
    <div className="pt-2">
      <a
        href="/"
        className="inline-flex items-center gap-1.5 bg-[#8B5E3C] hover:bg-[#724C30] text-white py-3 px-6 rounded-xl font-semibold text-xs shadow-md transition-all"
      >
        Return to Studio Lobby
      </a>
    </div>
  </div>
);

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          
          {/* Public / Customer Routes nested inside standard Layout Header/Footer */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="product/:slug" element={<ProductDetails />} />
            <Route path="categories" element={<Categories />} />
            <Route path="category/:slug" element={<CategoryProducts />} />
            <Route path="cart" element={<Cart />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="custom-order" element={<CustomOrder />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="login" element={<Auth />} />
            <Route path="register" element={<Auth />} />
            <Route path="order-success" element={<OrderSuccess />} />
            
            {/* Legal Policies */}
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
            <Route path="terms" element={<TermsAndConditions />} />
            <Route path="return-policy" element={<ReturnPolicy />} />

            {/* Protected Customer Dashboard */}
            <Route
              path="dashboard"
              element={
                <ProtectedRoute allowedRoles={['customer', 'admin']}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Secure Admin Dashboard (Nested Route Layout) */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            {/* Default Admin View maps to Overview */}
            <Route index element={<AdminOverview />} />
            
            {/* Inventory management */}
            <Route path="products" element={<AdminProducts />} />
            <Route path="products/add" element={<AdminProductForm />} />
            <Route path="products/edit/:id" element={<AdminProductForm />} />
            
            {/* Category / Department management */}
            <Route path="categories" element={<AdminCategories />} />
            
            {/* Sales order streams */}
            <Route path="orders" element={<AdminOrders />} />
            
            {/* Bespoke commissioning requests */}
            <Route path="custom-requests" element={<AdminCustomRequests />} />
          </Route>

          {/* 404 Redirect Fallback */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}
