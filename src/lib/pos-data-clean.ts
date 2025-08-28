import { useProductStore } from '@/stores/product';
import { Product, Category, Inventory, Branch } from '@/types';

// Simple product data initialization
export function initializePOSData() {
  const { setProducts, setCategories } = useProductStore.getState();
  
  // Categories
  const categories: Category[] = [
    { id: 'all', name: 'All Products', color: '#6B7280', isActive: true, sortOrder: 0, createdAt: new Date(), updatedAt: new Date() },
    { id: 'beverages', name: 'Beverages', color: '#3B82F6', isActive: true, sortOrder: 1, createdAt: new Date(), updatedAt: new Date() },
    { id: 'food', name: 'Food', color: '#EF4444', isActive: true, sortOrder: 2, createdAt: new Date(), updatedAt: new Date() },
    { id: 'electronics', name: 'Electronics', color: '#8B5CF6', isActive: true, sortOrder: 3, createdAt: new Date(), updatedAt: new Date() },
    { id: 'clothing', name: 'Clothing', color: '#10B981', isActive: true, sortOrder: 4, createdAt: new Date(), updatedAt: new Date() },
    { id: 'snacks', name: 'Snacks', color: '#F59E0B', isActive: true, sortOrder: 5, createdAt: new Date(), updatedAt: new Date() },
    { id: 'office', name: 'Office Supplies', color: '#6366F1', isActive: true, sortOrder: 6, createdAt: new Date(), updatedAt: new Date() },
  ];

  // Create dummy branch for inventory
  const dummyBranch: Branch = {
    id: 'main',
    name: 'Main Branch',
    address: '123 Business St',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  // Helper function to create inventory
  const createInventory = (id: string, productId: string, quantity: number, costPrice: number, sellingPrice: number, reorderPoint: number): Inventory => ({
    id,
    productId,
    product: {} as Product, // Will be filled by the system
    branchId: 'main',
    branch: dummyBranch,
    quantity,
    costPrice,
    sellingPrice,
    reorderPoint,
    updatedAt: new Date()
  });

  // Products with proper structure
  const products: Product[] = [
    {
      id: '1',
      name: 'Coca Cola 500ml',
      description: 'Refreshing cola drink',
      basePrice: 2.50,
      sku: 'COK-500',
      barcode: '1234567890123',
      categoryId: 'beverages',
      category: categories[1],
      imageUrl: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=300&h=300&fit=crop',
      taxRate: 15,
      isActive: true,
      minStock: 10,
      maxStock: 100,
      unit: 'piece',
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: [createInventory('1', '1', 50, 1.50, 2.50, 10)]
    },
    {
      id: '2',
      name: 'Sprite 500ml',
      description: 'Lemon-lime soda',
      basePrice: 2.50,
      sku: 'SPR-500',
      barcode: '1234567890124',
      categoryId: 'beverages',
      category: categories[1],
      imageUrl: 'https://images.unsplash.com/photo-1625772299848-391b89dd7be5?w=300&h=300&fit=crop',
      taxRate: 15,
      isActive: true,
      minStock: 10,
      unit: 'piece',
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: [createInventory('2', '2', 30, 1.50, 2.50, 10)]
    },
    {
      id: '3',
      name: 'Bottled Water 1L',
      description: 'Pure drinking water',
      basePrice: 1.00,
      sku: 'WAT-1L',
      barcode: '1234567890125',
      categoryId: 'beverages',
      category: categories[1],
      imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop',
      taxRate: 0,
      isActive: true,
      minStock: 20,
      unit: 'piece',
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: [createInventory('3', '3', 100, 0.50, 1.00, 20)]
    },
    {
      id: '4',
      name: 'Chicken Burger',
      description: 'Grilled chicken burger with fries',
      basePrice: 8.50,
      sku: 'CHK-BUR',
      barcode: '1234567890126',
      categoryId: 'food',
      category: categories[2],
      imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop',
      taxRate: 15,
      isActive: true,
      minStock: 0,
      unit: 'piece',
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: []
    },
    {
      id: '5',
      name: 'Pizza Margherita',
      description: 'Classic margherita pizza',
      basePrice: 12.00,
      sku: 'PIZ-MAR',
      barcode: '1234567890127',
      categoryId: 'food',
      category: categories[2],
      imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=300&fit=crop',
      taxRate: 15,
      isActive: true,
      minStock: 0,
      unit: 'piece',
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: []
    },
    {
      id: '6',
      name: 'USB Cable Type-C',
      description: '2m USB-C charging cable',
      basePrice: 15.00,
      sku: 'USB-C-2M',
      barcode: '1234567890128',
      categoryId: 'electronics',
      category: categories[3],
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
      taxRate: 15,
      isActive: true,
      minStock: 5,
      unit: 'piece',
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: [createInventory('6', '6', 15, 8.00, 15.00, 5)]
    },
    {
      id: '7',
      name: 'Wireless Earbuds',
      description: 'Bluetooth wireless earbuds',
      basePrice: 45.00,
      sku: 'WRL-EAR',
      barcode: '1234567890129',
      categoryId: 'electronics',
      category: categories[3],
      imageUrl: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=300&h=300&fit=crop',
      taxRate: 15,
      isActive: true,
      minStock: 3,
      unit: 'piece',
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: [createInventory('7', '7', 8, 25.00, 45.00, 3)]
    },
    {
      id: '8',
      name: 'Cotton T-Shirt',
      description: 'Basic cotton t-shirt',
      basePrice: 18.00,
      sku: 'TSH-COT',
      barcode: '1234567890130',
      categoryId: 'clothing',
      category: categories[4],
      imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
      taxRate: 15,
      isActive: true,
      minStock: 5,
      unit: 'piece',
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: [createInventory('8', '8', 25, 10.00, 18.00, 5)]
    },
    {
      id: '9',
      name: 'Potato Chips',
      description: 'Crispy potato chips',
      basePrice: 3.50,
      sku: 'POT-CHP',
      barcode: '1234567890131',
      categoryId: 'snacks',
      category: categories[5],
      imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=300&fit=crop',
      taxRate: 15,
      isActive: true,
      minStock: 10,
      unit: 'piece',
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: [createInventory('9', '9', 40, 2.00, 3.50, 10)]
    },
    {
      id: '10',
      name: 'Chocolate Bar',
      description: 'Milk chocolate bar',
      basePrice: 2.75,
      sku: 'CHO-BAR',
      barcode: '1234567890132',
      categoryId: 'snacks',
      category: categories[5],
      imageUrl: 'https://images.unsplash.com/photo-1499195333224-3ce974eecb47?w=300&h=300&fit=crop',
      taxRate: 15,
      isActive: true,
      minStock: 15,
      unit: 'piece',
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: [createInventory('10', '10', 60, 1.50, 2.75, 15)]
    },
    {
      id: '11',
      name: 'Ballpoint Pen',
      description: 'Blue ink ballpoint pen',
      basePrice: 1.50,
      sku: 'PEN-BLU',
      barcode: '1234567890138',
      categoryId: 'office',
      category: categories[6],
      imageUrl: 'https://images.unsplash.com/photo-1586952518485-11b180e92764?w=300&h=300&fit=crop',
      taxRate: 15,
      isActive: true,
      minStock: 20,
      unit: 'piece',
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: [createInventory('11', '11', 80, 0.75, 1.50, 20)]
    },
    {
      id: '12',
      name: 'Notebook A4',
      description: 'A4 ruled notebook 200 pages',
      basePrice: 5.50,
      sku: 'NOT-A4',
      barcode: '1234567890139',
      categoryId: 'office',
      category: categories[6],
      imageUrl: 'https://images.unsplash.com/photo-1544716278-e513176f20a5?w=300&h=300&fit=crop',
      taxRate: 15,
      isActive: true,
      minStock: 10,
      unit: 'piece',
      createdAt: new Date(),
      updatedAt: new Date(),
      inventory: [createInventory('12', '12', 45, 3.00, 5.50, 10)]
    }
  ];

  // Initialize stores
  setCategories(categories);
  setProducts(products);
  
  console.log('POS data initialized:', { categories: categories.length, products: products.length });
}
