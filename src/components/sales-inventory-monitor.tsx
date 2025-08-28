'use client';

import { useEffect } from 'react';
import { useCartStore } from '@/stores/cart';
import { useProductStore } from '@/stores/product';
import { useActivityStore } from '@/stores/activity';
import { useSalesStore } from '@/stores/sales';

/**
 * Component that monitors sales and inventory changes,
 * triggering low stock alerts when needed
 */
export default function SalesInventoryMonitor() {
  const { getLowStockItems } = useProductStore();
  const { recordLowStockAlert } = useActivityStore();
  const { sales } = useSalesStore();
  const { completedSales } = useCartStore();
  
  // Check inventory after sales are completed
  useEffect(() => {
    if (completedSales.length === 0) return;
    
    // Get current low stock products
    const lowStockProducts = getLowStockItems();
    
    if (lowStockProducts.length > 0) {
      // Record the alert
      recordLowStockAlert(lowStockProducts);
    }
    
    // Reset completed sales
    useCartStore.setState({ completedSales: [] });
  }, [completedSales, getLowStockItems, recordLowStockAlert]);
  
  // Also monitor general sales changes
  useEffect(() => {
    // This will trigger less often, only when the entire sales state changes
    const lowStockProducts = getLowStockItems();
    if (lowStockProducts.length > 0) {
      // We don't want to spam alerts, so we'll only trigger if there are critical items
      const criticalItems = lowStockProducts.filter(item => 
        item.currentStock === 0 || item.currentStock < item.threshold * 0.25
      );
      
      if (criticalItems.length > 0) {
        recordLowStockAlert(criticalItems);
      }
    }
  }, [sales, getLowStockItems, recordLowStockAlert]);
  
  return null;
}
