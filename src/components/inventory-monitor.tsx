'use client';

import { useLowStockMonitor } from "@/hooks/use-low-stock-monitor";

/**
 * Background component that monitors inventory levels
 */
export default function InventoryMonitor() {
  // Use the monitor hook to check for low stock items
  useLowStockMonitor(300000); // Check every 5 minutes
  
  // This component doesn't render anything
  return null;
}
