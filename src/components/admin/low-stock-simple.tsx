'use client';

import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { useProductStore } from '@/stores/product';

export default function LowStockSimple() {
  const { getLowStockItems } = useProductStore();
  const lowStockItems = getLowStockItems();

  if (lowStockItems.length === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-muted-foreground">
            <AlertTriangle className="h-8 w-8 mx-auto mb-2" />
            <p>No low stock items</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="space-y-2">
          {lowStockItems.slice(0, 3).map((item) => (
            <div key={item.id} className="flex items-center justify-between p-2 bg-amber-50 rounded">
              <span className="text-sm font-medium">{item.name}</span>
              <span className="text-xs text-amber-600">{item.currentStock} left</span>
            </div>
          ))}
          {lowStockItems.length > 3 && (
            <p className="text-xs text-muted-foreground text-center">
              +{lowStockItems.length - 3} more items
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
