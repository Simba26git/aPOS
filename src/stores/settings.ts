import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppSettings } from '@/types';

interface SettingsStore {
  settings: AppSettings;
  theme: 'light' | 'dark' | 'system';
  currency: string;
  isOffline: boolean;
  
  // Actions
  updateSettings: (settings: Partial<AppSettings>) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setCurrency: (currency: string) => void;
  setOfflineStatus: (isOffline: boolean) => void;
  resetSettings: () => void;
}

const defaultSettings: AppSettings = {
  businessName: 'Modern POS',
  address: '123 Business Street, Harare, Zimbabwe',
  phone: '+263 4 123 456',
  email: 'info@modernpos.com',
  currency: 'USD',
  taxRate: 15, // 15% VAT for Zimbabwe
  receiptFooter: 'Thank you for your business!',
  theme: 'system',
  language: 'en',
  timezone: 'Africa/Harare',
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      theme: 'system',
      currency: 'USD',
      isOffline: false,

      updateSettings: (newSettings) => {
        set(state => ({
          settings: {
            ...state.settings,
            ...newSettings,
          },
        }));
      },

      setTheme: (theme) => {
        set({ theme });
        
        // Apply theme to document
        const root = document.documentElement;
        if (theme === 'dark') {
          root.classList.add('dark');
        } else if (theme === 'light') {
          root.classList.remove('dark');
        } else {
          // System theme
          const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          if (isDark) {
            root.classList.add('dark');
          } else {
            root.classList.remove('dark');
          }
        }
      },

      setCurrency: (currency) => {
        set({ currency });
        get().updateSettings({ currency });
      },

      setOfflineStatus: (isOffline) => {
        set({ isOffline });
      },

      resetSettings: () => {
        set({ 
          settings: defaultSettings,
          theme: 'system',
          currency: 'USD',
        });
      },
    }),
    {
      name: 'settings-storage',
      partialize: (state) => ({
        settings: state.settings,
        theme: state.theme,
        currency: state.currency,
      }),
    }
  )
);
