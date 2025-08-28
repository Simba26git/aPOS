import { useEffect } from 'react';
import { useProductStore } from '@/stores/product';
import { useActivityStore } from '@/stores/activity';

/**
 * Hook to monitor inventory levels and trigger low stock notifications
 * @param checkInterval - The interval in milliseconds to check for low stock (default: 60000 - every minute)
 */
export function useLowStockMonitor(checkInterval = 60000) {
  const { getLowStockItems } = useProductStore();
  const { recordLowStockAlert, lowStockItems } = useActivityStore();
  
  useEffect(() => {
    // Initial check when the component mounts
    const checkLowStock = () => {
      const lowStockProducts = getLowStockItems();
      
      // If there are low stock items and they're different from what we already have, record an alert
      if (lowStockProducts.length > 0) {
        // Filter out items we've already alerted about
        const existingIds = new Set(lowStockItems.map(item => item.id));
        const newLowStockItems = lowStockProducts.filter(item => !existingIds.has(item.id));
        
        // Only record if there are new low stock items
        if (newLowStockItems.length > 0) {
          recordLowStockAlert(newLowStockItems);
        }
      }
    };
    
    // Run the initial check
    checkLowStock();
    
    // Set up interval for regular checking
    const intervalId = setInterval(checkLowStock, checkInterval);
    
    // Clean up the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, [getLowStockItems, recordLowStockAlert, lowStockItems, checkInterval]);
}
