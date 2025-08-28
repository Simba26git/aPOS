import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, Category, SearchFilters } from '@/types';

interface ProductStore {
  products: Product[];
  categories: Category[];
  selectedCategory: string | null;
  searchQuery: string;
  searchFilters: SearchFilters;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  setCategories: (categories: Category[]) => void;
  setSelectedCategory: (categoryId: string | null) => void;
  setSearchQuery: (query: string) => void;
  setSearchFilters: (filters: SearchFilters) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Computed
  getFilteredProducts: () => Product[];
  getProductById: (id: string) => Product | undefined;
  getProductByBarcode: (barcode: string) => Product | undefined;
  getCategoryById: (id: string) => Category | undefined;
  getProductsByCategory: (categoryId: string) => Product[];
  getLowStockItems: () => { id: string; name: string; barcode?: string; currentStock: number; threshold: number; category: string; lastRestocked?: Date }[];
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set, get) => ({
      products: [],
      categories: [],
      selectedCategory: null,
      searchQuery: '',
      searchFilters: {},
      isLoading: false,
      error: null,

      setProducts: (products) => set({ products }),
      addProduct: (product) => set((state) => ({ 
        products: [...state.products, product] 
      })),
      updateProduct: (id, updates) => set((state) => ({
        products: state.products.map(p => p.id === id ? { ...p, ...updates } : p)
      })),
      deleteProduct: (id) => set((state) => ({
        products: state.products.filter(p => p.id !== id)
      })),
      setCategories: (categories) => set({ categories }),
      setSelectedCategory: (categoryId) => set({ selectedCategory: categoryId }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSearchFilters: (filters) => set({ searchFilters: filters }),
      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),

      getFilteredProducts: () => {
        const { products, selectedCategory, searchQuery, searchFilters } = get();
        
        let filtered = products.filter(product => product.isActive);

        // Filter by category
        if (selectedCategory && selectedCategory !== 'all') {
          filtered = filtered.filter(product => product.categoryId === selectedCategory);
        }

        // Filter by search query
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase().trim();
          filtered = filtered.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.description?.toLowerCase().includes(query) ||
            product.sku.toLowerCase().includes(query) ||
            product.barcode?.toLowerCase().includes(query)
          );
        }

        // Filter by price range
        if (searchFilters.priceRange) {
          const { min, max } = searchFilters.priceRange;
          filtered = filtered.filter(product =>
            product.basePrice >= min && product.basePrice <= max
          );
        }

        // Filter by stock availability
        if (searchFilters.inStock) {
          filtered = filtered.filter(product =>
            product.inventory && product.inventory.some(inv => inv.quantity > 0)
          );
        }

        return filtered;
      },

      getProductById: (id) => {
        const { products } = get();
        return products.find(product => product.id === id);
      },

      getProductByBarcode: (barcode) => {
        const { products } = get();
        return products.find(product => product.barcode === barcode);
      },

      getCategoryById: (id) => {
        const { categories } = get();
        return categories.find(category => category.id === id);
      },

      getProductsByCategory: (categoryId) => {
        const { products } = get();
        return products.filter(product => 
          product.categoryId === categoryId && product.isActive
        );
      },
      
      getLowStockItems: () => {
        const { products, categories } = get();
        
        // Filter products that have inventory lower than minStock threshold
        const lowStockItems = products
          .filter(product => {
            // Get the sum of all inventory quantities
            const totalQuantity = product.inventory
              ? product.inventory.reduce((sum, inv) => sum + inv.quantity, 0)
              : 0;
              
            // Product is low on stock if the quantity is below minStock
            return totalQuantity < product.minStock && product.isActive;
          })
          .map(product => {
            // Find the category name
            const category = categories.find(c => c.id === product.categoryId);
            
            // Get the sum of all inventory quantities
            const currentStock = product.inventory
              ? product.inventory.reduce((sum, inv) => sum + inv.quantity, 0)
              : 0;
              
            // Find the most recent restock date if available
            const lastRestocked = product.inventory && product.inventory.length > 0
              ? product.inventory
                .filter(inv => inv.lastRestocked)
                .sort((a, b) => {
                  const dateA = a.lastRestocked ? new Date(a.lastRestocked).getTime() : 0;
                  const dateB = b.lastRestocked ? new Date(b.lastRestocked).getTime() : 0;
                  return dateB - dateA;
                })[0]?.lastRestocked
              : undefined;
              
            return {
              id: product.id,
              name: product.name,
              barcode: product.barcode,
              currentStock,
              threshold: product.minStock,
              category: category?.name || 'Uncategorized',
              lastRestocked: lastRestocked ? new Date(lastRestocked) : undefined
            };
          })
          // Sort by criticality (lowest stock to threshold ratio first)
          .sort((a, b) => {
            const ratioA = a.currentStock / a.threshold;
            const ratioB = b.currentStock / b.threshold;
            return ratioA - ratioB;
          });
          
        return lowStockItems;
      },
    }),
    {
      name: 'product-storage',
      partialize: (state) => ({
        products: state.products,
        categories: state.categories,
      }),
    }
  )
);
