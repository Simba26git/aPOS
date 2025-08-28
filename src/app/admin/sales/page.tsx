'use client';

import { useState } from 'react';
import { useSalesStore } from '@/stores/sales';
import { useAuthStore } from '@/stores/auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  Download, 
  Eye,
  Calendar,
  CreditCard,
  Banknote,
  Smartphone,
  Building,
  Filter,
  ArrowUpDown,
  Printer
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import { printReceipt } from '@/lib/receipt-printer';
import ManagerDashboard from '@/components/manager/manager-dashboard';

export default function SalesPage() {
  const { user } = useAuthStore();
  const { sales } = useSalesStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState('today'); // 'today', 'week', 'month', 'all'
  const [paymentFilter, setPaymentFilter] = useState('all'); // 'all', 'CASH', 'CARD', etc.
  
  // Return manager dashboard for manager users on other admin pages
  if (user?.role === 'MANAGER' && window.location.pathname !== '/admin/sales') {
    return <ManagerDashboard />;
  }
  
  const handleViewSale = (sale: any) => {
    console.log('Viewing sale:', sale);
    // TODO: Implement sale details modal/page
  };

  const handlePrintReceipt = (sale: any) => {
    printReceipt({
      sale,
      businessInfo: {
        name: 'aPOS Store',
        address: '123 Business St, City, State 12345',
        phone: '+1 (555) 123-4567',
        email: 'info@apos.com'
      }
    });
  };

  // Filter sales based on search and filters
  const filteredSales = sales.filter(sale => {
    // Search filter
    const matchesSearch = 
      sale.saleNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sale.customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      sale.user?.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Date filter
    let matchesDate = true;
    const saleDate = new Date(sale.createdAt);
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    
    if (dateRange === 'today') {
      matchesDate = saleDate >= startOfDay;
    } else if (dateRange === 'week') {
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay());
      matchesDate = saleDate >= startOfWeek;
    } else if (dateRange === 'month') {
      const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      matchesDate = saleDate >= startOfMonth;
    }
    
    // Payment filter
    let matchesPayment = true;
    if (paymentFilter !== 'all') {
      matchesPayment = sale.payments.some(payment => payment.method === paymentFilter);
    }
    
    return matchesSearch && matchesDate && matchesPayment;
  });
  
  // Calculate totals
  const totalSales = filteredSales.reduce((sum, sale) => sum + sale.total, 0);
  const totalItems = filteredSales.reduce((sum, sale) => sum + sale.items.length, 0);
  
  // Payment method icon map
  const paymentMethodIcons = {
    'CASH': Banknote,
    'CARD': CreditCard,
    'MOBILE_MONEY': Smartphone,
    'BANK_TRANSFER': Building
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-emerald-800">Sales Management</h1>
          <p className="text-muted-foreground">View and manage sales transactions</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          <Download className="mr-2 h-4 w-4" /> Export Report
        </Button>
      </div>
      
      {/* Sales overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Total Revenue</CardDescription>
            <CardTitle className="text-2xl font-bold">{formatCurrency(totalSales)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">
              {filteredSales.length} transaction{filteredSales.length !== 1 ? 's' : ''}
            </div>
          </CardContent>
        </Card>
        
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Total Items Sold</CardDescription>
            <CardTitle className="text-2xl font-bold">{totalItems}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">
              Avg. {(totalItems / (filteredSales.length || 1)).toFixed(1)} items per sale
            </div>
          </CardContent>
        </Card>
        
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Average Sale Value</CardDescription>
            <CardTitle className="text-2xl font-bold">
              {formatCurrency(totalSales / (filteredSales.length || 1))}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">
              Per transaction average
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Filters and sales table */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle>Transactions</CardTitle>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <div className="flex items-center space-x-2 flex-1">
              <Input
                placeholder="Search sales..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-emerald-200 focus:border-emerald-500"
              />
              <Button size="icon" className="bg-emerald-600 hover:bg-emerald-700">
                <Search className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2">
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-[140px]">
                  <div className="flex items-center">
                    <Calendar className="mr-2 h-4 w-4" />
                    <span className="capitalize">{dateRange}</span>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={paymentFilter} onValueChange={setPaymentFilter}>
                <SelectTrigger className="w-[160px]">
                  <div className="flex items-center">
                    <Filter className="mr-2 h-4 w-4" />
                    <span>Payment Method</span>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Methods</SelectItem>
                  <SelectItem value="CASH">Cash</SelectItem>
                  <SelectItem value="CARD">Card</SelectItem>
                  <SelectItem value="MOBILE_MONEY">Mobile Money</SelectItem>
                  <SelectItem value="BANK_TRANSFER">Bank Transfer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader className="bg-emerald-50">
                <TableRow>
                  <TableHead>Sale #</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSales.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      <p className="text-muted-foreground">No sales found for the selected filters.</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredSales.map((sale) => {
                    const paymentMethod = sale.payments[0]?.method || 'CASH';
                    const PaymentIcon = paymentMethodIcons[paymentMethod as keyof typeof paymentMethodIcons] || CreditCard;
                    
                    return (
                      <TableRow key={sale.id}>
                        <TableCell>
                          <div className="font-medium">{sale.saleNumber}</div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{formatDate(sale.createdAt)}</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(sale.createdAt).toLocaleTimeString()}
                          </div>
                        </TableCell>
                        <TableCell>
                          {sale.customer ? (
                            <div>
                              <div className="font-medium">{sale.customer.name}</div>
                              {sale.customer.phone && (
                                <div className="text-sm text-muted-foreground">{sale.customer.phone}</div>
                              )}
                            </div>
                          ) : (
                            <span className="text-muted-foreground">Walk-in Customer</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <PaymentIcon className="h-4 w-4 text-muted-foreground" />
                            <span>{paymentMethod.replace('_', ' ')}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {formatCurrency(sale.total)}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            className={
                              sale.status === 'COMPLETED' 
                                ? 'bg-emerald-100 text-emerald-800 border-emerald-200' 
                                : sale.status === 'REFUNDED'
                                ? 'bg-red-100 text-red-800 border-red-200'
                                : 'bg-amber-100 text-amber-800 border-amber-200'
                            }
                          >
                            {sale.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button size="sm" variant="ghost" onClick={() => handleViewSale(sale)}>
                              <Eye className="h-4 w-4 mr-1" /> View
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(sale)}>
                              <Printer className="h-4 w-4 mr-1" /> Print
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
        
        <CardFooter className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing <strong>{filteredSales.length}</strong> of <strong>{sales.length}</strong> transactions
          </div>
          {filteredSales.length > 0 && (
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm" disabled>Next</Button>
            </div>
          )}
        </CardFooter>
      </Card>
      
      {/* Payment method breakdown */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-emerald-800">Payment Methods</CardTitle>
          <CardDescription>Breakdown by payment type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {['CASH', 'CARD', 'MOBILE_MONEY', 'BANK_TRANSFER'].map((method) => {
              const methodSales = filteredSales.filter(sale => 
                sale.payments.some(payment => payment.method === method)
              );
              const methodTotal = methodSales.reduce((sum, sale) => sum + sale.total, 0);
              const percentage = (methodSales.length / (filteredSales.length || 1)) * 100;
              const PaymentIcon = paymentMethodIcons[method as keyof typeof paymentMethodIcons];
              
              return (
                <div key={method} className="border rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="p-2 bg-emerald-100 rounded-full">
                      <PaymentIcon className="h-5 w-5 text-emerald-600" />
                    </div>
                    <span className="font-medium">{method.replace('_', ' ')}</span>
                  </div>
                  <div className="text-2xl font-bold">{formatCurrency(methodTotal)}</div>
                  <div className="text-sm text-muted-foreground flex items-center justify-between mt-2">
                    <span>{methodSales.length} transactions</span>
                    <span>{percentage.toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-1 bg-gray-100 rounded-full mt-2">
                    <div 
                      className="h-full bg-emerald-600 rounded-full" 
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
