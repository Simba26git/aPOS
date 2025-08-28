import { useEffect } from 'react';
import { useBusinessSettingsStore } from '@/stores/business-settings';
import { useReceiptStore } from '@/stores/receipt';
import { useSettingsStore } from '@/stores/settings';

/**
 * Custom hook to keep all stores synchronized with business settings
 * This ensures that changes in the business settings are reflected everywhere
 */
export const useSystemSync = () => {
  const businessSettings = useBusinessSettingsStore(state => state.settings);
  const { syncWithBusinessSettings } = useReceiptStore();
  const { updateSettings: updateAppSettings, setCurrency } = useSettingsStore();

  useEffect(() => {
    // Sync receipt settings with business settings
    syncWithBusinessSettings();
    
    // Sync app settings with business settings
    updateAppSettings({
      businessName: businessSettings.storeName,
      address: businessSettings.storeAddress,
      phone: businessSettings.storePhone,
      email: businessSettings.storeEmail,
      currency: businessSettings.currency,
      taxRate: businessSettings.taxRate,
      receiptFooter: businessSettings.receiptFooter,
      theme: businessSettings.theme,
      timezone: businessSettings.timezone,
    });
    
    // Update currency across the system
    setCurrency(businessSettings.currency);
    
    // Apply theme globally
    const root = document.documentElement;
    if (businessSettings.theme === 'dark') {
      root.classList.add('dark');
    } else if (businessSettings.theme === 'light') {
      root.classList.remove('dark');
    } else {
      // System theme
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.toggle('dark', isDark);
    }
  }, [
    businessSettings.storeName,
    businessSettings.storeAddress,
    businessSettings.storePhone,
    businessSettings.storeEmail,
    businessSettings.currency,
    businessSettings.taxRate,
    businessSettings.receiptFooter,
    businessSettings.theme,
    businessSettings.timezone,
    syncWithBusinessSettings,
    updateAppSettings,
    setCurrency
  ]);

  return {
    isMaintenanceMode: businessSettings.maintenanceMode,
    currency: businessSettings.currency,
    theme: businessSettings.theme,
    storeName: businessSettings.storeName,
    businessSettings
  };
};

/**
 * Currency formatter hook that uses business settings
 */
export const useCurrencyFormatter = () => {
  const { getFormattedCurrency } = useBusinessSettingsStore();
  const currency = useBusinessSettingsStore(state => state.settings.currency);
  
  const formatCurrency = (amount: number): string => {
    return getFormattedCurrency(amount);
  };
  
  return { formatCurrency, currency };
};

/**
 * Date/Time formatter hook that uses business settings
 */
export const useDateTimeFormatter = () => {
  const { getFormattedDate, getFormattedTime } = useBusinessSettingsStore();
  const settings = useBusinessSettingsStore(state => state.settings);
  
  const formatDate = (date: Date): string => {
    return getFormattedDate(date);
  };
  
  const formatTime = (date: Date): string => {
    return getFormattedTime(date);
  };
  
  const formatDateTime = (date: Date): string => {
    return `${formatDate(date)} ${formatTime(date)}`;
  };
  
  return { 
    formatDate, 
    formatTime, 
    formatDateTime,
    timezone: settings.timezone,
    dateFormat: settings.dateFormat,
    timeFormat: settings.timeFormat
  };
};
