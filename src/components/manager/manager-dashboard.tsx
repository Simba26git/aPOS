'use client';

import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/stores/auth';
import { useSalesStore } from '@/stores/sales';
import { useProductStore } from '@/stores/product';
import { useActivityStore } from '@/stores/activity';
import { formatCurrency } from '@/lib/utils';
import { 
  TrendingUp,
  Users,
  ShoppingBag,
  Clock,
  UserCheck,
  AlertOctagon,
  ChevronRight,
  BarChart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import LowStockNotifications from '@/components/admin/low-stock-notifications';
import { useLowStockMonitor } from '@/hooks/use-low-stock-monitor';

export default function ManagerDashboard() {
  const { user } = useAuthStore();
  const { getTotalSales, getTodaysSales, getTotalOrders, getTopProducts } = useSalesStore();
  const { getLowStockItems } = useProductStore();
  const { lowStockItems, dismissLowStockAlert } = useActivityStore();

  // Use the low stock monitor hook to check for low stock items
  useLowStockMonitor();

  // Get sales data
  const todaySales = getTodaysSales();
  const totalSales = getTotalSales();
  const totalOrders = getTotalOrders();
  const topProducts = getTopProducts(5);
  
  // Get low stock items
  const allLowStockItems = getLowStockItems();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-emerald-800">Manager Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back, {user?.name || 'Manager'}
        </p>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Today's Sales</CardDescription>
            <CardTitle className="text-2xl font-bold">{formatCurrency(todaySales.reduce((sum, sale) => sum + sale.total, 0))}</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">{todaySales.length} orders</div>
              <div className="p-2 bg-emerald-100 rounded-full">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Total Sales</CardDescription>
            <CardTitle className="text-2xl font-bold">{formatCurrency(totalSales)}</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">{totalOrders} total orders</div>
              <div className="p-2 bg-emerald-100 rounded-full">
                <ShoppingBag className="h-4 w-4 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Staff Today</CardDescription>
            <CardTitle className="text-2xl font-bold">5 Active</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">2 managers, 3 cashiers</div>
              <div className="p-2 bg-emerald-100 rounded-full">
                <UserCheck className="h-4 w-4 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Inventory Alerts</CardDescription>
            <CardTitle className="text-2xl font-bold">{allLowStockItems.length} Items</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                {allLowStockItems.length > 0 
                  ? 'Low stock warnings' 
                  : 'All stock levels are good'}
              </div>
              <div className={`p-2 rounded-full ${allLowStockItems.length > 0 ? 'bg-red-100' : 'bg-emerald-100'}`}>
                <AlertOctagon className={`h-4 w-4 ${allLowStockItems.length > 0 ? 'text-red-600' : 'text-emerald-600'}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Recent sales */}
        <Card className="col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-emerald-800">Recent Sales</CardTitle>
              <CardDescription>Latest transactions from today</CardDescription>
            </div>
            <Button variant="outline" className="text-xs" size="sm">
              View All <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todaySales.slice(0, 5).map((sale, index) => (
                <div key={index} className="flex items-center justify-between border-b pb-2">
                  <div>
                    <div className="font-medium">{sale.saleNumber}</div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(sale.createdAt).toLocaleTimeString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{formatCurrency(sale.total)}</div>
                    <div className="text-sm text-muted-foreground">
                      {sale.items.length} items
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top products */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-emerald-800">Top Products</CardTitle>
            <CardDescription>Best selling items</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                      <span className="font-medium text-emerald-800">{index + 1}</span>
                    </div>
                    <div>
                      <div className="font-medium">{item.product.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {item.quantity} sold
                      </div>
                    </div>
                  </div>
                  <div className="font-medium">{formatCurrency(item.revenue)}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Low Stock Notifications */}
      {allLowStockItems.length > 0 && (
        <div className="mb-6">
          <LowStockNotifications 
            items={allLowStockItems}
            maxHeight="400px"
            onDismiss={dismissLowStockAlert}
          />
        </div>
      )}
    </div>
  );
}
