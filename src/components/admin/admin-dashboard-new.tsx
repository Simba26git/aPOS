'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/auth';
import { useProductStore } from '@/stores/product';
import { useSalesStore } from '@/stores/sales';
import { useActivityStore } from '@/stores/activity';
import { formatCurrency, formatDate } from '@/lib/utils';
import * as Icons from 'lucide-react';
import Link from 'next/link';
import { previewReceipt } from '@/lib/receipt-printer';
import { toast } from 'sonner';

const AdminDashboard = () => {
  const { user } = useAuthStore();
  const { products, getLowStockItems } = useProductStore();
  const { sales, getTotalSales, getTodaysSales } = useSalesStore();
  const { logs } = useActivityStore();

  // Derived stats
  const activeProducts = products.filter(product => product.isActive).length;
  const lowStockItems = getLowStockItems();
  const lowStockCount = lowStockItems.length;
  const todaySales = getTodaysSales();
  const todayRevenue = todaySales.reduce((sum, sale) => sum + sale.total, 0);
  const totalRevenue = getTotalSales();
  
  // Recent activity
  const recentLogs = logs.slice(0, 5);

  // Test receipt function
  const testReceipt = () => {
    const sampleSale = {
      id: 'test-sale',
      saleNumber: 'TEST-001',
      items: [
        {
          id: 'item-1',
          product: { id: 'prod-1', name: 'Premium Coffee ☕', price: 4.99, barcode: '123456789012' },
          quantity: 2, unitPrice: 4.99, lineTotal: 9.98
        },
        {
          id: 'item-2',
          product: { id: 'prod-2', name: 'Chocolate Croissant 🥐', price: 3.50, barcode: '123456789013' },
          quantity: 1, unitPrice: 3.50, lineTotal: 3.50
        }
      ],
      subtotal: 13.48, taxAmount: 1.08, discountAmount: 0, total: 14.56,
      createdAt: new Date(),
      user: { id: 'user-1', name: user?.name || 'Admin User' },
      payments: [{ id: 'payment-1', method: 'CASH', amount: 15.00 }]
    } as any;

    previewReceipt({
      sale: sampleSale,
      businessInfo: {
        name: 'aPOS Modern Store',
        address: '123 Business Street, City, State 12345',
        phone: '+1 (555) 123-4567',
        email: 'contact@apos.com'
      }
    });
    
    toast.success('Test receipt opened in new window');
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={testReceipt} size="sm">
            <Icons.Printer className="h-4 w-4 mr-2" />
            Test Receipt
          </Button>
          <p className="text-sm text-muted-foreground">
            Welcome back, {user?.name}
          </p>
        </div>
      </div>
      
      {/* Key metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Today's Revenue</CardDescription>
            <CardTitle className="text-2xl font-bold">
              {formatCurrency(todayRevenue)}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">{todaySales.length} sales</div>
              <div className="p-2 bg-primary/10 rounded-full">
                <Icons.DollarSign className="h-4 w-4 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Revenue</CardDescription>
            <CardTitle className="text-2xl font-bold">
              {formatCurrency(totalRevenue)}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">{sales.length} sales</div>
              <div className="p-2 bg-primary/10 rounded-full">
                <Icons.TrendingUp className="h-4 w-4 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Products</CardDescription>
            <CardTitle className="text-2xl font-bold">
              {activeProducts}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">Active products</div>
              <div className="p-2 bg-primary/10 rounded-full">
                <Icons.Package className="h-4 w-4 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Inventory Alerts</CardDescription>
            <CardTitle className="text-2xl font-bold">
              {lowStockCount}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">Low stock items</div>
              <div className="p-2 bg-red-100 rounded-full">
                <Icons.AlertTriangle className="h-4 w-4 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <Link href="/admin/security">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-indigo-100 rounded-full">
                  <Icons.Shield className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">Security Center</h3>
                  <p className="text-xs text-muted-foreground">Manage users & roles</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/inventory">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-full">
                  <Icons.Package className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">Inventory</h3>
                  <p className="text-xs text-muted-foreground">Manage products</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/reports">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-full">
                  <Icons.BarChart3 className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">Reports</h3>
                  <p className="text-xs text-muted-foreground">Sales analytics</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/settings">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-full">
                  <Icons.Settings className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">Settings</h3>
                  <p className="text-xs text-muted-foreground">System config</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Activity and alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Low stock notifications */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-medium">Inventory Alerts</h2>
            <Link href="/admin/inventory">
              <Button variant="outline" size="sm">
                View All
              </Button>
            </Link>
          </div>
          <Card>
            <CardContent className="p-4">
              {lowStockCount === 0 ? (
                <div className="text-center text-muted-foreground py-6">
                  <Icons.AlertTriangle className="h-8 w-8 mx-auto mb-2" />
                  <p>No low stock items</p>
                </div>
              ) : (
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
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent activity */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-medium">Recent Activity</h2>
            <Link href="/admin/activity">
              <Button variant="outline" size="sm">
                View All
              </Button>
            </Link>
          </div>
          <Card>
            <CardContent className="p-0">
              <div className="space-y-0">
                {recentLogs.length === 0 ? (
                  <div className="flex items-center justify-center py-6 text-muted-foreground">
                    <Icons.FileText className="h-4 w-4 mr-2" />
                    <span>No recent activity</span>
                  </div>
                ) : (
                  <div className="divide-y">
                    {recentLogs.map((log) => (
                      <div key={log.id} className="flex items-start p-4">
                        <div className="mr-4">
                          {log.type === 'LOGIN' && (
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                              <Icons.Users className="h-4 w-4 text-green-600" />
                            </div>
                          )}
                          {log.type === 'LOGOUT' && (
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                              <Icons.Users className="h-4 w-4 text-blue-600" />
                            </div>
                          )}
                          {log.type === 'VOID' && (
                            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                              <Icons.ShoppingCart className="h-4 w-4 text-red-600" />
                            </div>
                          )}
                          {log.type === 'LOW_STOCK' && (
                            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                              <Icons.Package className="h-4 w-4 text-amber-600" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{log.details}</p>
                          <div className="flex items-center text-xs text-muted-foreground mt-1">
                            <span>{formatDate(new Date(log.timestamp))}</span>
                            <span className="mx-1">•</span>
                            <span>{log.userName}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
