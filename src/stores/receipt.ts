import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useBusinessSettingsStore } from './business-settings';

export interface ReceiptSettings {
  // Business settings
  storeName: string;
  
  // Logo settings
  enableFrontLogo: boolean;
  enableBackLogo: boolean;
  frontLogo: string;
  backLogo: string;
  frontLogoWidth: number;
  backLogoWidth: number;
  frontLogoPosition: 'left' | 'center' | 'right';
  backLogoPosition: 'left' | 'center' | 'right';
  
  // Layout settings
  receiptWidth: number;
  fontSize: 'small' | 'medium' | 'large';
  
  // Content settings
  footerMessage: string;
  contactInfo: string;
}

interface ReceiptStore {
  settings: ReceiptSettings;
  updateSettings: (updates: Partial<ReceiptSettings>) => void;
  uploadLogo: (position: 'front' | 'back', logoData: string) => void;
  removeLogo: (position: 'front' | 'back') => void;
  resetSettings: () => void;
  syncWithBusinessSettings: () => void;
}

const defaultSettings: ReceiptSettings = {
  storeName: 'aPOS Modern Store',
  enableFrontLogo: false,
  enableBackLogo: false,
  frontLogo: '',
  backLogo: '',
  frontLogoWidth: 50,
  backLogoWidth: 30,
  frontLogoPosition: 'center',
  backLogoPosition: 'center',
  receiptWidth: 80,
  fontSize: 'medium',
  footerMessage: 'Thank you for your business!',
  contactInfo: 'Phone: +1 234 567 8890\nEmail: info@business.com\nWebsite: www.business.com'
};

export const useReceiptStore = create<ReceiptStore>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      
      updateSettings: (updates) => {
        set((state) => ({
          settings: { ...state.settings, ...updates }
        }));
      },
      
      uploadLogo: (position, logoData) => {
        set((state) => ({
          settings: {
            ...state.settings,
            [position === 'front' ? 'frontLogo' : 'backLogo']: logoData,
            [position === 'front' ? 'enableFrontLogo' : 'enableBackLogo']: true
          }
        }));
      },
      
      removeLogo: (position) => {
        set((state) => ({
          settings: {
            ...state.settings,
            [position === 'front' ? 'frontLogo' : 'backLogo']: '',
            [position === 'front' ? 'enableFrontLogo' : 'enableBackLogo']: false
          }
        }));
      },
      
      resetSettings: () => {
        set({ settings: defaultSettings });
      },
      
      syncWithBusinessSettings: () => {
        // Get current business settings
        const businessSettings = useBusinessSettingsStore.getState().settings;
        
        // Update receipt settings with business settings
        set(state => ({
          settings: {
            ...state.settings,
            storeName: businessSettings.storeName,
            footerMessage: businessSettings.receiptFooter,
            contactInfo: `Phone: ${businessSettings.storePhone}\nEmail: ${businessSettings.storeEmail}\nAddress: ${businessSettings.storeAddress}${businessSettings.storeWebsite ? `\nWebsite: ${businessSettings.storeWebsite}` : ''}`
          }
        }));
      }
    }),
    {
      name: 'receipt-settings'
    }
  )
);
