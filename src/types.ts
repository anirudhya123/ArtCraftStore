export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  discountPrice?: number;
  images: string[];
  description: string;
  shortDescription: string;
  size: string;
  material: string;
  color: string;
  stock: number;
  rating: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: 'customer' | 'admin';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string | null;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  items: CartItem[];
  subtotal: number;
  deliveryCharge: number;
  total: number;
  paymentMethod: string;
  status: 'Pending' | 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
}

export interface CustomOrderRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  productType: string;
  size: string;
  colorTheme: string;
  budget: number;
  deliveryDate: string;
  referenceImage?: string;
  message: string;
  status: 'Pending' | 'In Review' | 'Accepted' | 'Completed' | 'Rejected';
  createdAt: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export type OrderStatus = Order['status'];
export type CustomRequestStatus = CustomOrderRequest['status'];
