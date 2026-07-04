import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Category, User, CartItem, Order, CustomOrderRequest, ToastMessage } from '../types';
import { mockProducts, mockCategories, mockUsers } from '../data/mockData';

interface StoreContextProps {
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  wishlist: string[]; // array of product IDs
  orders: Order[];
  customRequests: CustomOrderRequest[];
  currentUser: User | null;
  toasts: ToastMessage[];
  
  // Cart Actions
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getCartSubtotal: () => number;
  getCartTotal: () => number;
  getDeliveryCharge: () => number;

  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Order Actions
  placeOrder: (customerData: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    paymentMethod: string;
  }) => Order | null;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;

  // Custom Order Actions
  submitCustomOrder: (requestData: {
    name: string;
    phone: string;
    email: string;
    productType: string;
    size: string;
    colorTheme: string;
    budget: number;
    deliveryDate: string;
    message: string;
    referenceImage?: string;
  }) => void;
  updateCustomOrderStatus: (requestId: string, status: CustomOrderRequest['status']) => void;

  // Admin / Product Actions
  addProduct: (productData: Omit<Product, 'id' | 'slug' | 'createdAt' | 'rating'>) => void;
  editProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;

  // Admin / Category Actions
  addCategory: (categoryData: Omit<Category, 'id' | 'slug'>) => void;
  editCategory: (category: Category) => void;
  deleteCategory: (categoryId: string) => void;

  // User Auth Simulation
  login: (email: string, role: 'customer' | 'admin') => boolean;
  registerUser: (userData: Omit<User, 'id'>) => void;
  logout: () => void;
  updateUserProfile: (updatedUser: User) => void;

  // Notification Toast Actions
  addToast: (message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextProps | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // --- Initialize States from localStorage or fallback mock ---
  const [products, setProducts] = useState<Product[]>(() => {
    const local = localStorage.getItem('artcraft_products');
    return local ? JSON.parse(local) : mockProducts;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const local = localStorage.getItem('artcraft_categories');
    return local ? JSON.parse(local) : mockCategories;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const local = localStorage.getItem('artcraft_cart');
    return local ? JSON.parse(local) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const local = localStorage.getItem('artcraft_wishlist');
    return local ? JSON.parse(local) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const local = localStorage.getItem('artcraft_orders');
    return local ? JSON.parse(local) : [];
  });

  const [customRequests, setCustomRequests] = useState<CustomOrderRequest[]>(() => {
    const local = localStorage.getItem('artcraft_custom_requests');
    return local ? JSON.parse(local) : [];
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const local = localStorage.getItem('artcraft_current_user');
    return local ? JSON.parse(local) : null;
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // --- Sync States with localStorage ---
  useEffect(() => {
    localStorage.setItem('artcraft_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('artcraft_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('artcraft_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('artcraft_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('artcraft_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('artcraft_custom_requests', JSON.stringify(customRequests));
  }, [customRequests]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('artcraft_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('artcraft_current_user');
    }
  }, [currentUser]);

  // --- Toast Handler ---
  const addToast = (message: string, type: ToastMessage['type'] = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- Cart Operations ---
  const addToCart = (product: Product, quantity: number = 1) => {
    if (product.stock <= 0) {
      addToast('Sorry, this handmade item is currently out of stock!', 'error');
      return;
    }

    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        const newQty = existing.quantity + quantity;
        if (newQty > product.stock) {
          addToast(`Only ${product.stock} items available in stock.`, 'info');
          return prevCart.map((item) =>
            item.product.id === product.id ? { ...item, quantity: product.stock } : item
          );
        }
        addToast(`Updated ${product.name} quantity to ${newQty} in your cart.`, 'success');
        return prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: newQty } : item
        );
      } else {
        const finalQty = Math.min(quantity, product.stock);
        addToast(`Added ${product.name} to your cart.`, 'success');
        return [...prevCart, { product, quantity: finalQty }];
      }
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const item = cart.find((c) => c.product.id === productId);
    if (!item) return;

    if (quantity > item.product.stock) {
      addToast(`Only ${item.product.stock} items are available in stock.`, 'info');
      quantity = item.product.stock;
    }

    setCart((prevCart) =>
      prevCart.map((c) => (c.product.id === productId ? { ...c, quantity } : c))
    );
    addToast('Cart updated.', 'success');
  };

  const removeFromCart = (productId: string) => {
    const item = cart.find((c) => c.product.id === productId);
    if (item) {
      setCart((prevCart) => prevCart.filter((c) => c.product.id !== productId));
      addToast(`Removed ${item.product.name} from your cart.`, 'info');
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartSubtotal = () => {
    return cart.reduce((acc, item) => {
      const price = item.product.discountPrice || item.product.price;
      return acc + price * item.quantity;
    }, 0);
  };

  const getDeliveryCharge = () => {
    const subtotal = getCartSubtotal();
    if (subtotal === 0) return 0;
    // Free delivery on orders above ₹999
    return subtotal > 999 ? 0 : 99;
  };

  const getCartTotal = () => {
    return getCartSubtotal() + getDeliveryCharge();
  };

  // --- Wishlist Operations ---
  const toggleWishlist = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;

    setWishlist((prev) => {
      const isAlready = prev.includes(productId);
      if (isAlready) {
        addToast(`Removed ${prod.name} from wishlist.`, 'info');
        return prev.filter((id) => id !== productId);
      } else {
        addToast(`Added ${prod.name} to wishlist.`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.includes(productId);
  };

  // --- Placing Orders ---
  const placeOrder = (customerData: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    paymentMethod: string;
  }) => {
    if (cart.length === 0) {
      addToast('Your cart is empty!', 'error');
      return null;
    }

    const subtotal = getCartSubtotal();
    const deliveryCharge = getDeliveryCharge();
    const total = subtotal + deliveryCharge;

    const newOrder: Order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      userId: currentUser ? currentUser.id : null,
      customerName: customerData.name,
      email: customerData.email,
      phone: customerData.phone,
      address: customerData.address,
      city: customerData.city,
      state: customerData.state,
      pincode: customerData.pincode,
      items: [...cart],
      subtotal,
      deliveryCharge,
      total,
      paymentMethod: customerData.paymentMethod,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    // Deduct stock levels
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        const cartItem = cart.find((item) => item.product.id === p.id);
        if (cartItem) {
          return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
        }
        return p;
      })
    );

    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    clearCart();
    addToast('Hooray! Your order has been placed successfully.', 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prevOrders) =>
      prevOrders.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
    addToast(`Order ${orderId} status updated to ${status}.`, 'success');
  };

  // --- Custom Orders ---
  const submitCustomOrder = (requestData: {
    name: string;
    phone: string;
    email: string;
    productType: string;
    size: string;
    colorTheme: string;
    budget: number;
    deliveryDate: string;
    message: string;
    referenceImage?: string;
  }) => {
    const newRequest: CustomOrderRequest = {
      id: `CRQ-${Math.floor(100000 + Math.random() * 900000)}`,
      ...requestData,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    setCustomRequests((prev) => [newRequest, ...prev]);
    addToast('Your custom order request has been submitted to the artist!', 'success');
  };

  const updateCustomOrderStatus = (requestId: string, status: CustomOrderRequest['status']) => {
    setCustomRequests((prev) =>
      prev.map((req) => (req.id === requestId ? { ...req, status } : req))
    );
    addToast(`Request status updated to ${status}.`, 'success');
  };

  // --- Admin / Product Operations ---
  const addProduct = (productData: Omit<Product, 'id' | 'slug' | 'createdAt' | 'rating'>) => {
    const slug = productData.name
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/\s+/g, '-');

    const newProduct: Product = {
      ...productData,
      id: `prod-${Math.random().toString(36).substr(2, 9)}`,
      slug,
      rating: 5.0, // newly added products start with perfect ratings
      createdAt: new Date().toISOString()
    };

    setProducts((prev) => [newProduct, ...prev]);
    addToast(`Successfully added product: ${newProduct.name}`, 'success');
  };

  const editProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    addToast(`Successfully updated product: ${updated.name}`, 'success');
  };

  const deleteProduct = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (prod) {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      addToast(`Deleted product: ${prod.name}`, 'info');
    }
  };

  // --- Admin / Category Operations ---
  const addCategory = (categoryData: Omit<Category, 'id' | 'slug'>) => {
    const slug = categoryData.name
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/\s+/g, '-');

    const newCategory: Category = {
      ...categoryData,
      id: `cat-${Math.random().toString(36).substr(2, 9)}`,
      slug
    };

    setCategories((prev) => [...prev, newCategory]);
    addToast(`Successfully created category: ${newCategory.name}`, 'success');
  };

  const editCategory = (updated: Category) => {
    setCategories((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    addToast(`Successfully updated category: ${updated.name}`, 'success');
  };

  const deleteCategory = (categoryId: string) => {
    const cat = categories.find((c) => c.id === categoryId);
    if (cat) {
      setCategories((prev) => prev.filter((c) => c.id !== categoryId));
      addToast(`Deleted category: ${cat.name}`, 'info');
    }
  };

  // --- Auth Simulation ---
  const login = (email: string, role: 'customer' | 'admin') => {
    const matchingUser = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
    
    if (matchingUser) {
      setCurrentUser(matchingUser);
      addToast(`Welcome back, ${matchingUser.name}! Logged in as ${role === 'admin' ? 'Administrator' : 'Customer'}.`, 'success');
      return true;
    } else {
      // Create user on the fly if not exists (for demo ease)
      const isAnirudhEmail = email.toLowerCase() === 'anirudhyad54@gmail.com';
      const actualRole = isAnirudhEmail ? 'admin' : role;
      
      const defaultUser: User = {
        id: `usr-${Math.random().toString(36).substr(2, 9)}`,
        name: actualRole === 'admin' ? 'Anirudh Admin' : email.split('@')[0],
        email: email,
        phone: '9876543210',
        address: '123 Fine Arts Lane, Creative Colony',
        role: actualRole
      };
      
      setCurrentUser(defaultUser);
      addToast(`Account created! Welcome, ${defaultUser.name}.`, 'success');
      return true;
    }
  };

  const registerUser = (userData: Omit<User, 'id'>) => {
    const newUser: User = {
      id: `usr-${Math.random().toString(36).substr(2, 9)}`,
      ...userData
    };
    setCurrentUser(newUser);
    addToast(`Welcome ${newUser.name}, registration completed successfully!`, 'success');
  };

  const logout = () => {
    if (currentUser) {
      addToast(`Logged out from ${currentUser.name}. Bye for now!`, 'info');
      setCurrentUser(null);
    }
  };

  const updateUserProfile = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    addToast('Profile successfully saved.', 'success');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        cart,
        wishlist,
        orders,
        customRequests,
        currentUser,
        toasts,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        getCartSubtotal,
        getCartTotal,
        getDeliveryCharge,
        toggleWishlist,
        isInWishlist,
        placeOrder,
        updateOrderStatus,
        submitCustomOrder,
        updateCustomOrderStatus,
        addProduct,
        editProduct,
        deleteProduct,
        addCategory,
        editCategory,
        deleteCategory,
        login,
        registerUser,
        logout,
        updateUserProfile,
        addToast,
        removeToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
