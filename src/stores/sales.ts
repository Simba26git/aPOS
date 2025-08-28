import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Sale, SaleItem, Product, User, Branch } from '@/types';
import { generateSaleNumber } from '@/lib/utils';

interface SalesStore {
  sales: Sale[];
  currentSale: Sale | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  createSale: (items: SaleItem[], paymentMethod: string, amountPaid: number, customerId?: string) => Promise<Sale>;
  getSales: () => Sale[];
  getSaleById: (id: string) => Sale | undefined;
  getSalesByDateRange: (startDate: Date, endDate: Date) => Sale[];
  getSalesByCustomer: (customerId: string) => Sale[];
  getTodaysSales: () => Sale[];
  getTotalSales: () => number;
  getTotalOrders: () => number;
  getAverageOrderValue: () => number;
  getSalesByCategory: () => { [key: string]: number };
  getTopProducts: (limit?: number) => { product: Product; quantity: number; revenue: number }[];
  setCurrentSale: (sale: Sale | null) => void;
  clearSales: () => void;
}

export const useSalesStore = create<SalesStore>()(
  persist(
    (set, get) => ({
      sales: [],
      currentSale: null,
      isLoading: false,
      error: null,

      createSale: async (items: SaleItem[], paymentMethod: string, amountPaid: number, customerId?: string) => {
        set({ isLoading: true, error: null });

        try {
          const subtotal = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
          const taxAmount = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity * (item.taxRate || 0) / 100), 0);
          const total = subtotal + taxAmount;

          const newSale: Sale = {
            id: Date.now().toString(),
            saleNumber: generateSaleNumber(),
            customerId,
            userId: 'current-user',
            branchId: 'main-branch',
            subtotal,
            taxAmount,
            discountAmount: 0,
            total,
            status: 'COMPLETED',
            paymentStatus: 'PAID',
            items,
            payments: [{
              id: Date.now().toString() + '-payment',
              saleId: Date.now().toString(),
              sale: {} as Sale, // Will be filled by relation
              method: paymentMethod as any,
              amount: amountPaid,
              status: 'COMPLETED',
              processedAt: new Date()
            }],
            createdAt: new Date(),
            updatedAt: new Date(),
            user: {
              id: 'current-user',
              name: 'Current User',
              email: 'user@example.com',
              role: 'CASHIER'
            } as User,
            branch: {
              id: 'main-branch',
              name: 'Main Branch',
              address: '123 Main St'
            } as Branch
          };

          set(state => ({
            sales: [newSale, ...state.sales],
            currentSale: newSale,
            isLoading: false
          }));

          return newSale;
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : 'Failed to create sale',
            isLoading: false
          });
          throw error;
        }
      },

      getSales: () => {
        return get().sales;
      },

      getSaleById: (id: string) => {
        return get().sales.find(sale => sale.id === id);
      },

      getSalesByDateRange: (startDate: Date, endDate: Date) => {
        return get().sales.filter(sale => {
          const saleDate = new Date(sale.createdAt);
          return saleDate >= startDate && saleDate <= endDate;
        });
      },

      getSalesByCustomer: (customerId: string) => {
        return get().sales.filter(sale => sale.customerId === customerId);
      },

      getTodaysSales: () => {
        const today = new Date();
        const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);
        
        return get().getSalesByDateRange(startOfDay, endOfDay);
      },

      getTotalSales: () => {
        return get().sales.reduce((sum, sale) => sum + sale.total, 0);
      },

      getTotalOrders: () => {
        return get().sales.length;
      },

      getAverageOrderValue: () => {
        const sales = get().sales;
        if (sales.length === 0) return 0;
        return get().getTotalSales() / sales.length;
      },

      getSalesByCategory: () => {
        const sales = get().sales;
        const categoryTotals: { [key: string]: number } = {};

        sales.forEach(sale => {
          sale.items.forEach(item => {
            const categoryName = item.product?.category?.name || 'Unknown';
            categoryTotals[categoryName] = (categoryTotals[categoryName] || 0) + (item.unitPrice * item.quantity);
          });
        });

        return categoryTotals;
      },

      getTopProducts: (limit = 10) => {
        const sales = get().sales;
        const productStats: { [key: string]: { product: Product; quantity: number; revenue: number } } = {};

        sales.forEach(sale => {
          sale.items.forEach(item => {
            if (item.product) {
              const productId = item.product.id;
              if (!productStats[productId]) {
                productStats[productId] = {
                  product: item.product,
                  quantity: 0,
                  revenue: 0
                };
              }
              productStats[productId].quantity += item.quantity;
              productStats[productId].revenue += item.unitPrice * item.quantity;
            }
          });
        });

        return Object.values(productStats)
          .sort((a, b) => b.revenue - a.revenue)
          .slice(0, limit);
      },

      setCurrentSale: (sale: Sale | null) => {
        set({ currentSale: sale });
      },

      clearSales: () => {
        set({ sales: [], currentSale: null });
      }
    }),
    {
      name: 'sales-store',
      partialize: (state) => ({
        sales: state.sales,
        currentSale: state.currentSale
      })
    }
  )
);
