export interface User {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'MANAGER' | 'CASHIER';
  branchId?: string;
  branch?: Branch;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
  profileImage?: string; // URL or base64 string for profile picture
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone?: string;
  email?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  barcode?: string;
  sku: string;
  categoryId: string;
  category: Category;
  basePrice: number;
  taxRate: number;
  isActive: boolean;
  imageUrl?: string;
  minStock: number;
  maxStock?: number;
  unit: string;
  inventory?: Inventory[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
  products?: Product[];
}

export interface Inventory {
  id: string;
  productId: string;
  product: Product;
  branchId: string;
  branch: Branch;
  quantity: number;
  costPrice: number;
  sellingPrice: number;
  reorderPoint: number;
  lastRestocked?: Date;
  updatedAt: Date;
}

export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  dateOfBirth?: Date;
  loyaltyPoints: number;
  totalSpent: number;
  lastVisit?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Sale {
  id: string;
  saleNumber: string;
  customerId?: string;
  customer?: Customer;
  userId: string;
  user: User;
  branchId: string;
  branch: Branch;
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  total: number;
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED' | 'REFUNDED';
  paymentStatus: 'PENDING' | 'PAID' | 'PARTIAL' | 'FAILED' | 'REFUNDED';
  notes?: string;
  items: SaleItem[];
  payments: Payment[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SaleItem {
  id: string;
  saleId: string;
  sale: Sale;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  discountRate: number;
  taxRate: number;
  lineTotal: number;
}

export interface Payment {
  id: string;
  saleId: string;
  sale: Sale;
  method: 'CASH' | 'CARD' | 'MOBILE_MONEY' | 'BANK_TRANSFER' | 'STORE_CREDIT';
  amount: number;
  reference?: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
  processedAt: Date;
}

// Cart types for frontend state management
export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  discountRate: number;
  lineTotal: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  total: number;
  customerId?: string;
  customer?: Customer;
}

// Dashboard types
export interface SalesReport {
  totalSales: number;
  totalRevenue: number;
  averageOrderValue: number;
  topProducts: Array<{
    product: Product;
    quantity: number;
    revenue: number;
  }>;
  salesByHour: Array<{
    hour: number;
    sales: number;
    revenue: number;
  }>;
  salesByPaymentMethod: Array<{
    method: string;
    count: number;
    amount: number;
  }>;
}

export interface InventoryAlert {
  id: string;
  product: Product;
  currentStock: number;
  reorderPoint: number;
  severity: 'LOW' | 'CRITICAL' | 'OUT_OF_STOCK';
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Settings types
export interface AppSettings {
  businessName: string;
  address: string;
  phone: string;
  email: string;
  currency: string;
  taxRate: number;
  receiptFooter: string;
  theme: 'light' | 'dark' | 'system';
  language: string;
  timezone: string;
}

// Offline sync types
export interface OfflineTransaction {
  id: string;
  type: 'SALE' | 'INVENTORY_UPDATE' | 'CUSTOMER_UPDATE';
  data: Record<string, unknown>;
  timestamp: Date;
  synced: boolean;
}

// Search types
export interface SearchFilters {
  category?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  inStock?: boolean;
  query?: string;
}

// Receipt types
export interface ReceiptData {
  sale: Sale;
  business: {
    name: string;
    address: string;
    phone: string;
    email: string;
  };
  qrCode?: string;
}
