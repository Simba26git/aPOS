import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ActivityType, ActivityLog } from '@/components/admin/activity-log';
import type { LowStockItem } from '@/components/admin/low-stock-notifications';

interface ActivityStore {
  logs: ActivityLog[];
  lowStockItems: LowStockItem[];
  dismissedAlerts: string[];
  
  // Activity log actions
  addLog: (log: Omit<ActivityLog, 'id'>) => void;
  clearLogs: () => void;
  
  // Low stock actions
  addLowStockItem: (item: LowStockItem) => void;
  updateLowStockItem: (id: string, updates: Partial<LowStockItem>) => void;
  dismissLowStockAlert: (id: string) => void;
  clearDismissedAlerts: () => void;
  
  // Login/logout tracking
  recordLogin: (userId: string, userName: string, userRole: string, details?: string) => void;
  recordLogout: (userId: string, userName: string, userRole: string, details?: string) => void;
  
  // Transaction void tracking
  recordVoidTransaction: (
    userId: string, 
    userName: string, 
    userRole: string, 
    transactionId: string, 
    amount: number, 
    items: number
  ) => void;
  
  // Low stock tracking
  recordLowStockAlert: (products: LowStockItem[]) => void;
}

export const useActivityStore = create<ActivityStore>()(
  persist(
    (set, get) => ({
      logs: [],
      lowStockItems: [],
      dismissedAlerts: [],
      
      addLog: (log) => set((state) => {
        const newLog: ActivityLog = {
          id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          ...log
        };
        
        return { 
          logs: [newLog, ...state.logs].slice(0, 500)  // Keep last 500 logs
        };
      }),
      
      clearLogs: () => set({ logs: [] }),
      
      addLowStockItem: (item) => set((state) => {
        const exists = state.lowStockItems.some(i => i.id === item.id);
        if (exists) return state;
        
        return { 
          lowStockItems: [...state.lowStockItems, item] 
        };
      }),
      
      updateLowStockItem: (id, updates) => set((state) => ({
        lowStockItems: state.lowStockItems.map(item => 
          item.id === id ? { ...item, ...updates } : item
        )
      })),
      
      dismissLowStockAlert: (id) => set((state) => ({
        dismissedAlerts: [...state.dismissedAlerts, id]
      })),
      
      clearDismissedAlerts: () => set({ dismissedAlerts: [] }),
      
      recordLogin: (userId, userName, userRole, details) => {
        const { addLog } = get();
        
        addLog({
          type: 'LOGIN',
          userId,
          userName,
          userRole,
          timestamp: new Date(),
          details: details || `${userName} logged in`
        });
      },
      
      recordLogout: (userId, userName, userRole, details) => {
        const { addLog } = get();
        
        addLog({
          type: 'LOGOUT',
          userId,
          userName,
          userRole,
          timestamp: new Date(),
          details: details || `${userName} logged out`
        });
      },
      
      recordVoidTransaction: (userId, userName, userRole, transactionId, amount, items) => {
        const { addLog } = get();
        
        addLog({
          type: 'VOID',
          userId,
          userName,
          userRole,
          timestamp: new Date(),
          details: `Voided transaction #${transactionId}`,
          metadata: {
            transactionId,
            amount,
            items
          }
        });
      },
      
      recordLowStockAlert: (products) => {
        const { addLog } = get();
        
        // Add each product to low stock items
        products.forEach(product => {
          get().addLowStockItem(product);
        });
        
        // Record the alert
        addLog({
          type: 'LOW_STOCK',
          userId: 'system',
          userName: 'System',
          userRole: 'SYSTEM',
          timestamp: new Date(),
          details: `${products.length} products have low stock`,
          metadata: {
            products
          }
        });
      }
    }),
    {
      name: 'pos-activity-storage',
    }
  )
);
