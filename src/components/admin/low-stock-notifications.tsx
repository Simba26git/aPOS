'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  Package, 
  ArrowUpRight, 
  Check,
  X,
  BellRing
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'next/navigation';
import { ScrollArea } from '@/components/ui/scroll-area';

export interface LowStockItem {
  id: string;
  name: string;
  barcode?: string;
  currentStock: number;
  threshold: number;
  category: string;
  lastRestocked?: Date;
}

interface LowStockNotificationsProps {
  items?: LowStockItem[];
  maxHeight?: string;
  onDismiss?: (id: string) => void;
}

export default function LowStockNotifications({ 
  items = [], 
  maxHeight = '300px',
  onDismiss 
}: LowStockNotificationsProps) {
  const router = useRouter();
  const { user } = useAuthStore();
  
  // Mock data if no items are provided
  const mockItems: LowStockItem[] = [
    {
      id: 'p1',
      name: 'Bread',
      barcode: '5901234123457',
      currentStock: 2,
      threshold: 5,
      category: 'Bakery',
      lastRestocked: new Date('2025-08-09')
    },
    {
      id: 'p2',
      name: 'Milk',
      barcode: '7622210144737',
      currentStock: 3,
      threshold: 10,
      category: 'Dairy',
      lastRestocked: new Date('2025-08-10')
    },
    {
      id: 'p3',
      name: 'Sugar',
      barcode: '8005235046689',
      currentStock: 4,
      threshold: 5,
      category: 'Groceries',
      lastRestocked: new Date('2025-08-08')
    },
    {
      id: 'p4',
      name: 'Rice (5kg)',
      barcode: '6009178231852',
      currentStock: 1,
      threshold: 8,
      category: 'Groceries',
      lastRestocked: new Date('2025-08-07')
    },
    {
      id: 'p5',
      name: 'Cooking Oil (2L)',
      barcode: '6001565160072',
      currentStock: 0,
      threshold: 6,
      category: 'Groceries',
      lastRestocked: new Date('2025-08-05')
    }
  ];
  
  const [dismissedItems, setDismissedItems] = useState<Set<string>>(new Set());
  
  // Use provided items or mock data
  const allItems = items.length > 0 ? items : mockItems;
  
  // Filter out dismissed items
  const activeItems = allItems.filter(item => !dismissedItems.has(item.id));
  
  // Calculate criticality level (0 = out of stock, 1 = very low, 2 = low)
  const getCriticalityLevel = (current: number, threshold: number): number => {
    if (current === 0) return 0;
    if (current <= threshold * 0.25) return 1;
    return 2;
  };
  
  // Get badge for criticality level
  const getCriticalityBadge = (level: number) => {
    switch (level) {
      case 0:
        return <Badge variant="destructive">Out of Stock</Badge>;
      case 1:
        return <Badge className="bg-orange-100 text-orange-800">Very Low</Badge>;
      case 2:
        return <Badge variant="outline" className="border-amber-500 text-amber-600">Low</Badge>;
      default:
        return null;
    }
  };
  
  const handleDismiss = (id: string) => {
    setDismissedItems(prev => new Set([...prev, id]));
    if (onDismiss) onDismiss(id);
  };
  
  const navigateToInventory = () => {
    router.push('/admin/inventory');
  };
  
  // Only manager and admin should see these notifications
  if (user?.role !== 'MANAGER' && user?.role !== 'ADMIN') {
    return null;
  }

  return (
    <Card className="border-amber-200 bg-amber-50/50">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <div>
              <CardTitle>Low Stock Alerts</CardTitle>
              <CardDescription>Items that need your attention</CardDescription>
            </div>
          </div>
          
          {activeItems.length > 0 && (
            <Button 
              variant="outline" 
              className="text-xs h-8 border-amber-200 hover:bg-amber-100"
              onClick={navigateToInventory}
            >
              <Package className="h-3.5 w-3.5 mr-1" />
              Go to Inventory
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className={`pr-4 -mr-4 ${maxHeight ? `max-h-[${maxHeight}]` : ''}`}>
          {activeItems.length === 0 ? (
            <div className="flex items-center justify-center py-8 text-muted-foreground">
              <Check className="h-5 w-5 mr-2 text-emerald-500" />
              <span>No low stock items to show</span>
            </div>
          ) : (
            <div className="space-y-3">
              {activeItems.map((item) => {
                const criticalityLevel = getCriticalityLevel(item.currentStock, item.threshold);
                
                return (
                  <div 
                    key={item.id} 
                    className={`p-3 rounded-lg border flex items-start gap-3 ${
                      criticalityLevel === 0 
                        ? 'bg-red-50 border-red-200' 
                        : criticalityLevel === 1 
                          ? 'bg-orange-50 border-orange-200'
                          : 'bg-amber-50 border-amber-200'
                    }`}
                  >
                    <div className="mt-0.5">
                      {criticalityLevel === 0 ? (
                        <AlertTriangle className="h-5 w-5 text-red-500" />
                      ) : criticalityLevel === 1 ? (
                        <AlertTriangle className="h-5 w-5 text-orange-500" />
                      ) : (
                        <BellRing className="h-5 w-5 text-amber-500" />
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className="font-medium">{item.name}</div>
                        {getCriticalityBadge(criticalityLevel)}
                      </div>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-1 text-sm">
                        <div>
                          <span className="text-muted-foreground">Current Stock:</span>{' '}
                          <span className="font-semibold">{item.currentStock}</span> / {item.threshold}
                        </div>
                        
                        {item.lastRestocked && (
                          <div className="text-xs text-muted-foreground">
                            Last Restocked: {formatDate(item.lastRestocked)}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2 mt-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-8 text-xs"
                          onClick={navigateToInventory}
                        >
                          <Package className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="h-8 text-xs"
                          onClick={() => handleDismiss(item.id)}
                        >
                          <X className="h-3 w-3 mr-1" />
                          Dismiss
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
