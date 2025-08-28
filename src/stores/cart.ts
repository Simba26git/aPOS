import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Cart, Product, Customer } from '@/types';
import { useBusinessSettingsStore } from './business-settings';

interface CartStore {
  cart: Cart;
  completedSales: Cart[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateDiscount: (productId: string, discountRate: number) => void;
  setCustomer: (customer: Customer | null) => void;
  applyDiscount: (discountAmount: number) => void;
  clearCart: () => void;
  calculateTotals: () => void;
  recordCompletedSale: (cart: Cart) => void;
}

const getTaxRate = () => {
  return useBusinessSettingsStore.getState().settings.taxRate / 100; // Convert percentage to decimal
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: {
        items: [],
        subtotal: 0,
        taxAmount: 0,
        discountAmount: 0,
        total: 0,
        customerId: undefined,
        customer: undefined,
      },
      completedSales: [],

      addItem: (product: Product, quantity = 1) => {
        const { cart } = get();
        const existingItem = cart.items.find(item => item.productId === product.id);

        if (existingItem) {
          get().updateQuantity(product.id, existingItem.quantity + quantity);
        } else {
          const newItem: CartItem = {
            id: `${product.id}-${Date.now()}`,
            productId: product.id,
            product,
            quantity,
            unitPrice: product.basePrice,
            discountRate: 0,
            lineTotal: product.basePrice * quantity,
          };

          set(state => ({
            cart: {
              ...state.cart,
              items: [...state.cart.items, newItem],
            },
          }));
        }
        
        get().calculateTotals();
      },

      removeItem: (productId: string) => {
        set(state => ({
          cart: {
            ...state.cart,
            items: state.cart.items.filter(item => item.productId !== productId),
          },
        }));
        
        get().calculateTotals();
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set(state => ({
          cart: {
            ...state.cart,
            items: state.cart.items.map(item =>
              item.productId === productId
                ? {
                    ...item,
                    quantity,
                    lineTotal: (item.unitPrice * quantity) * (1 - item.discountRate / 100),
                  }
                : item
            ),
          },
        }));
        
        get().calculateTotals();
      },

      updateDiscount: (productId: string, discountRate: number) => {
        set(state => ({
          cart: {
            ...state.cart,
            items: state.cart.items.map(item =>
              item.productId === productId
                ? {
                    ...item,
                    discountRate,
                    lineTotal: (item.unitPrice * item.quantity) * (1 - discountRate / 100),
                  }
                : item
            ),
          },
        }));
        
        get().calculateTotals();
      },

      setCustomer: (customer: Customer | null) => {
        set(state => ({
          cart: {
            ...state.cart,
            customerId: customer?.id,
            customer: customer || undefined,
          },
        }));
      },

      applyDiscount: (discountAmount: number) => {
        set(state => ({
          cart: {
            ...state.cart,
            discountAmount,
          },
        }));
        
        get().calculateTotals();
      },

      clearCart: () => {
        set({
          cart: {
            items: [],
            subtotal: 0,
            taxAmount: 0,
            discountAmount: 0,
            total: 0,
            customerId: undefined,
            customer: undefined,
          },
        });
      },

      calculateTotals: () => {
        const { cart } = get();
        const subtotal = cart.items.reduce((sum, item) => sum + item.lineTotal, 0);
        const taxAmount = subtotal * getTaxRate();
        const total = subtotal + taxAmount - cart.discountAmount;

        set(state => ({
          cart: {
            ...state.cart,
            subtotal,
            taxAmount,
            total: Math.max(0, total),
          },
        }));
      },
      
      recordCompletedSale: (cart: Cart) => {
        set(state => ({
          completedSales: [...state.completedSales, {...cart}]
        }));
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ cart: state.cart }),
    }
  )
);
