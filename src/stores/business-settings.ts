import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Central business settings that affect the entire system
export interface BusinessSettings {
  // Store Information
  storeName: string;
  storeEmail: string;
  storePhone: string;
  storeAddress: string;
  storeWebsite: string;
  
  // Business Details
  businessRegNumber: string;
  taxNumber: string;
  currency: string;
  taxRate: number;
  
  // Operational Settings
  timezone: string;
  language: string;
  dateFormat: string;
  timeFormat: '12h' | '24h';
  
  // Display Settings
  theme: 'light' | 'dark' | 'system';
  primaryColor: string;
  logoUrl: string;
  
  // POS Settings
  enableAutoLogout: boolean;
  autoLogoutMinutes: number;
  enableCashDrawer: boolean;
  enableReceipts: boolean;
  printReceiptsAutomatically: boolean;
  
  // Receipt Footer
  receiptFooter: string;
  receiptHeader: string;
  
  // Inventory Settings
  enableLowStockAlerts: boolean;
  lowStockThreshold: number;
  enableBarcodeScanning: boolean;
  
  // Security Settings
  enableBiometric: boolean;
  requireManagerApproval: boolean;
  managerApprovalLimit: number;
  
  // Notification Settings
  enableEmailNotifications: boolean;
  enableSMSNotifications: boolean;
  enableLowStockNotifications: boolean;
  enableSalesReportEmails: boolean;
  
  // System Settings
  backupEnabled: boolean;
  lastBackupDate: string | null;
  maintenanceMode: boolean;
}

interface BusinessSettingsStore {
  settings: BusinessSettings;
  isLoading: boolean;
  
  // Actions
  updateSettings: (updates: Partial<BusinessSettings>) => void;
  updateStoreName: (name: string) => void;
  updateStoreInfo: (info: { email?: string; phone?: string; address?: string; website?: string }) => void;
  updateBusinessDetails: (details: { regNumber?: string; taxNumber?: string; currency?: string; taxRate?: number }) => void;
  updateTheme: (theme: 'light' | 'dark' | 'system') => void;
  updatePOSSettings: (settings: { autoLogout?: boolean; logoutMinutes?: number; cashDrawer?: boolean }) => void;
  toggleMaintenanceMode: () => void;
  resetToDefaults: () => void;
  
  // Getters
  getFormattedCurrency: (amount: number) => string;
  getFormattedDate: (date: Date) => string;
  getFormattedTime: (date: Date) => string;
}

const defaultSettings: BusinessSettings = {
  // Store Information
  storeName: 'aPOS Modern Store',
  storeEmail: 'contact@apos.com',
  storePhone: '+1 (555) 123-4567',
  storeAddress: '123 Business Street, City, State 12345',
  storeWebsite: 'www.apos.com',
  
  // Business Details
  businessRegNumber: '',
  taxNumber: '',
  currency: 'USD',
  taxRate: 8.5, // Default sales tax percentage
  
  // Operational Settings
  timezone: 'America/New_York',
  language: 'en',
  dateFormat: 'MM/DD/YYYY',
  timeFormat: '12h',
  
  // Display Settings
  theme: 'system',
  primaryColor: '#0066cc',
  logoUrl: '',
  
  // POS Settings
  enableAutoLogout: true,
  autoLogoutMinutes: 30,
  enableCashDrawer: true,
  enableReceipts: true,
  printReceiptsAutomatically: true,
  
  // Receipt Content
  receiptFooter: 'Thank you for your business!',
  receiptHeader: '',
  
  // Inventory Settings
  enableLowStockAlerts: true,
  lowStockThreshold: 10,
  enableBarcodeScanning: true,
  
  // Security Settings
  enableBiometric: false,
  requireManagerApproval: true,
  managerApprovalLimit: 100.00,
  
  // Notification Settings
  enableEmailNotifications: true,
  enableSMSNotifications: false,
  enableLowStockNotifications: true,
  enableSalesReportEmails: true,
  
  // System Settings
  backupEnabled: true,
  lastBackupDate: null,
  maintenanceMode: false,
};

export const useBusinessSettingsStore = create<BusinessSettingsStore>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      isLoading: false,
      
      updateSettings: (updates) => {
        set(state => ({
          settings: { ...state.settings, ...updates }
        }));
        
        // Trigger theme updates if theme changed
        if (updates.theme) {
          get().updateTheme(updates.theme);
        }
      },
      
      updateStoreName: (name) => {
        set(state => ({
          settings: { ...state.settings, storeName: name }
        }));
      },
      
      updateStoreInfo: (info) => {
        set(state => ({
          settings: {
            ...state.settings,
            ...(info.email && { storeEmail: info.email }),
            ...(info.phone && { storePhone: info.phone }),
            ...(info.address && { storeAddress: info.address }),
            ...(info.website && { storeWebsite: info.website }),
          }
        }));
      },
      
      updateBusinessDetails: (details) => {
        set(state => ({
          settings: {
            ...state.settings,
            ...(details.regNumber && { businessRegNumber: details.regNumber }),
            ...(details.taxNumber && { taxNumber: details.taxNumber }),
            ...(details.currency && { currency: details.currency }),
            ...(details.taxRate !== undefined && { taxRate: details.taxRate }),
          }
        }));
      },
      
      updateTheme: (theme) => {
        set(state => ({
          settings: { ...state.settings, theme }
        }));
        
        // Apply theme to document
        const root = document.documentElement;
        if (theme === 'dark') {
          root.classList.add('dark');
        } else if (theme === 'light') {
          root.classList.remove('dark');
        } else {
          // System theme
          const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          root.classList.toggle('dark', isDark);
        }
      },
      
      updatePOSSettings: (settings) => {
        set(state => ({
          settings: {
            ...state.settings,
            ...(settings.autoLogout !== undefined && { enableAutoLogout: settings.autoLogout }),
            ...(settings.logoutMinutes && { autoLogoutMinutes: settings.logoutMinutes }),
            ...(settings.cashDrawer !== undefined && { enableCashDrawer: settings.cashDrawer }),
          }
        }));
      },
      
      toggleMaintenanceMode: () => {
        set(state => ({
          settings: {
            ...state.settings,
            maintenanceMode: !state.settings.maintenanceMode
          }
        }));
      },
      
      resetToDefaults: () => {
        set({ settings: defaultSettings });
      },
      
      // Utility functions
      getFormattedCurrency: (amount) => {
        const { currency } = get().settings;
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: currency,
        }).format(amount);
      },
      
      getFormattedDate: (date) => {
        const { dateFormat, language } = get().settings;
        const options: Intl.DateTimeFormatOptions = {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        };
        return new Intl.DateTimeFormat(language, options).format(date);
      },
      
      getFormattedTime: (date) => {
        const { timeFormat, language } = get().settings;
        const options: Intl.DateTimeFormatOptions = {
          hour: '2-digit',
          minute: '2-digit',
          hour12: timeFormat === '12h',
        };
        return new Intl.DateTimeFormat(language, options).format(date);
      },
    }),
    {
      name: 'business-settings-storage',
      version: 1,
    }
  )
);
