'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  DollarSign, 
  Calendar, 
  FileText, 
  Eye, 
  Search,
  UserCheck
} from 'lucide-react';
import { Sale } from '@/types';

interface SalesReportProps {
  sales: Sale[];
}

export function SalesReport({ sales }: SalesReportProps) {
  const [dateRange, setDateRange] = useState<'today' | 'week' | 'month' | 'custom'>('today');
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isViewSaleOpen, setIsViewSaleOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);

  // Calculate date ranges
  const getDateRange = () => {
    const today = new Date();
    const start = new Date();
    
    switch (dateRange) {
      case 'today':
        start.setHours(0, 0, 0, 0);
        today.setHours(23, 59, 59, 999);
        return { start, end: today };
      
      case 'week':
        start.setDate(today.getDate() - 7);
        return { start, end: today };
      
      case 'month':
        start.setMonth(today.getMonth() - 1);
        return { start, end: today };
      
      case 'custom':
        return { 
          start: new Date(startDate), 
          end: new Date(endDate)
        };
      
      default:
        return { start: today, end: today };
    }
  };

  // Filter sales based on date range and search term
  const filteredSales = () => {
    const { start, end } = getDateRange();
    
    return sales.filter(sale => {
      // Date filter
      const saleDate = new Date(sale.createdAt);
      const dateMatch = saleDate >= start && saleDate <= end;
      
      // Search term filter
      const searchMatch = !searchTerm || 
        sale.saleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.customer?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.user?.name?.toLowerCase().includes(searchTerm.toLowerCase());
      
      return dateMatch && searchMatch;
    });
  };

  // Calculate totals
  const calculateTotals = () => {
    const filtered = filteredSales();
    const totalAmount = filtered.reduce((sum, sale) => sum + sale.total, 0);
    const totalTax = filtered.reduce((sum, sale) => sum + sale.taxAmount, 0);
    const totalDiscount = filtered.reduce((sum, sale) => sum + sale.discountAmount, 0);
    
    return {
      count: filtered.length,
      amount: totalAmount,
      tax: totalTax,
      discount: totalDiscount
    };
  };

  const totals = calculateTotals();
  const filtered = filteredSales();

  // View sale details
  const handleViewSale = (sale: Sale) => {
    setSelectedSale(sale);
    setIsViewSaleOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex-1 space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">Sales Reports</h2>
        <p className="text-sm text-muted-foreground">
          View and analyze your sales data.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totals.count}</div>
            <p className="text-xs text-muted-foreground">transactions</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totals.amount.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">total sales amount</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tax Collected</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totals.tax.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">total tax amount</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Discounts Given</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totals.discount.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">total discount amount</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by sale number, customer, or cashier..."
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="flex gap-2">
          <Select
            value={dateRange}
            onValueChange={(value: 'today' | 'week' | 'month' | 'custom') => setDateRange(value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Date range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">Last 7 days</SelectItem>
              <SelectItem value="month">Last 30 days</SelectItem>
              <SelectItem value="custom">Custom range</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="flex-none">
            <Calendar className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {dateRange === 'custom' && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="startDate">Start Date</Label>
            <Input
              id="startDate"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="endDate">End Date</Label>
            <Input
              id="endDate"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>
      )}

      <div className="rounded-md border">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="px-4 py-3 font-medium text-left">Sale #</th>
                <th className="px-4 py-3 font-medium text-left">Date</th>
                <th className="px-4 py-3 font-medium text-left">Customer</th>
                <th className="px-4 py-3 font-medium text-left">Cashier</th>
                <th className="px-4 py-3 font-medium text-left">Items</th>
                <th className="px-4 py-3 font-medium text-left">Total</th>
                <th className="px-4 py-3 font-medium text-left">Status</th>
                <th className="px-4 py-3 font-medium text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map(sale => (
                  <tr key={sale.id} className="border-b hover:bg-muted/50">
                    <td className="px-4 py-3 font-medium">{sale.saleNumber}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(sale.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      {sale.customer ? (
                        <div className="flex items-center gap-2">
                          <UserCheck className="h-4 w-4 text-muted-foreground" />
                          <span>{sale.customer.name}</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">Walk-in</span>
                      )}
                    </td>
                    <td className="px-4 py-3">{sale.user?.name}</td>
                    <td className="px-4 py-3">{sale.items.length}</td>
                    <td className="px-4 py-3 font-medium">${sale.total.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="outline"
                        className={
                          sale.status === 'COMPLETED'
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : sale.status === 'CANCELLED'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : sale.status === 'REFUNDED'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-blue-50 text-blue-700 border-blue-200'
                        }
                      >
                        {sale.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center">
                        <Button variant="ghost" size="icon" onClick={() => handleViewSale(sale)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-4 py-8 text-center text-muted-foreground" colSpan={8}>
                    No sales found for the selected period.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Sale Dialog */}
      <Dialog open={isViewSaleOpen} onOpenChange={setIsViewSaleOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Sale Details #{selectedSale?.saleNumber}</DialogTitle>
          </DialogHeader>
          {selectedSale && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium">Sale Information</h4>
                  <div className="mt-2 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span>{new Date(selectedSale.createdAt).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge
                        variant="outline"
                        className={
                          selectedSale.status === 'COMPLETED'
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : selectedSale.status === 'CANCELLED'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : selectedSale.status === 'REFUNDED'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-blue-50 text-blue-700 border-blue-200'
                        }
                      >
                        {selectedSale.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Payment Status:</span>
                      <Badge
                        variant="outline"
                        className={
                          selectedSale.paymentStatus === 'PAID'
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : selectedSale.paymentStatus === 'FAILED'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : selectedSale.paymentStatus === 'REFUNDED'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-blue-50 text-blue-700 border-blue-200'
                        }
                      >
                        {selectedSale.paymentStatus}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium">Customer & Staff</h4>
                  <div className="mt-2 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Customer:</span>
                      <span>{selectedSale.customer?.name || 'Walk-in Customer'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Cashier:</span>
                      <span>{selectedSale.user?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Branch:</span>
                      <span>{selectedSale.branch?.name}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">Items</h4>
                <div className="rounded-md border">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b bg-muted/50">
                        <th className="px-3 py-2 font-medium text-left">Item</th>
                        <th className="px-3 py-2 font-medium text-right">Qty</th>
                        <th className="px-3 py-2 font-medium text-right">Price</th>
                        <th className="px-3 py-2 font-medium text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedSale.items.map(item => (
                        <tr key={item.id} className="border-b">
                          <td className="px-3 py-2">{item.product.name}</td>
                          <td className="px-3 py-2 text-right">{item.quantity}</td>
                          <td className="px-3 py-2 text-right">${item.unitPrice.toFixed(2)}</td>
                          <td className="px-3 py-2 text-right">${item.lineTotal.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-b">
                        <td className="px-3 py-2 font-medium" colSpan={3}>Subtotal</td>
                        <td className="px-3 py-2 text-right">${selectedSale.subtotal.toFixed(2)}</td>
                      </tr>
                      <tr className="border-b">
                        <td className="px-3 py-2 font-medium" colSpan={3}>Tax</td>
                        <td className="px-3 py-2 text-right">${selectedSale.taxAmount.toFixed(2)}</td>
                      </tr>
                      {selectedSale.discountAmount > 0 && (
                        <tr className="border-b">
                          <td className="px-3 py-2 font-medium" colSpan={3}>Discount</td>
                          <td className="px-3 py-2 text-right">${selectedSale.discountAmount.toFixed(2)}</td>
                        </tr>
                      )}
                      <tr className="font-medium">
                        <td className="px-3 py-2" colSpan={3}>Total</td>
                        <td className="px-3 py-2 text-right">${selectedSale.total.toFixed(2)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">Payments</h4>
                <div className="rounded-md border">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b bg-muted/50">
                        <th className="px-3 py-2 font-medium text-left">Method</th>
                        <th className="px-3 py-2 font-medium text-left">Reference</th>
                        <th className="px-3 py-2 font-medium text-left">Status</th>
                        <th className="px-3 py-2 font-medium text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedSale.payments.map(payment => (
                        <tr key={payment.id}>
                          <td className="px-3 py-2">{payment.method}</td>
                          <td className="px-3 py-2">{payment.reference || '-'}</td>
                          <td className="px-3 py-2">
                            <Badge variant="outline" className={
                              payment.status === 'COMPLETED' ? 'bg-green-50 text-green-700' : 
                              payment.status === 'FAILED' ? 'bg-red-50 text-red-700' :
                              'bg-blue-50 text-blue-700'
                            }>
                              {payment.status}
                            </Badge>
                          </td>
                          <td className="px-3 py-2 text-right">${payment.amount.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsViewSaleOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
