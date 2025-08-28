'use client';

import { useState } from 'react';
import { useAuthStore } from '@/stores/auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  ArrowDownUp,
  Calendar,
  Check,
  ChevronDown,
  CreditCard,
  Download,
  Eye,
  Filter, 
  Printer,
  Receipt,
  RefreshCw,
  Search,
  X
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import ManagerDashboard from '@/components/manager/manager-dashboard';

// Mock transactions data
const transactionsData = [
  {
    id: 'TX-20250810-0001',
    date: new Date('2025-08-10T09:15:32'),
    amount: 12500,
    items: 8,
    paymentMethod: 'CASH',
    status: 'COMPLETED',
    cashier: 'Mary Johnson',
    customer: null
  },
  {
    id: 'TX-20250810-0002',
    date: new Date('2025-08-10T09:45:12'),
    amount: 4500,
    items: 3,
    paymentMethod: 'CARD',
    status: 'COMPLETED',
    cashier: 'Mary Johnson',
    customer: 'John Smith'
  },
  {
    id: 'TX-20250810-0003',
    date: new Date('2025-08-10T10:10:45'),
    amount: 7800,
    items: 5,
    paymentMethod: 'CASH',
    status: 'COMPLETED',
    cashier: 'Robert Williams',
    customer: null
  },
  {
    id: 'TX-20250810-0004',
    date: new Date('2025-08-10T11:05:23'),
    amount: 15200,
    items: 12,
    paymentMethod: 'TRANSFER',
    status: 'COMPLETED',
    cashier: 'Mary Johnson',
    customer: 'Alice Brown'
  },
  {
    id: 'TX-20250810-0005',
    date: new Date('2025-08-10T12:30:08'),
    amount: 6500,
    items: 4,
    paymentMethod: 'CARD',
    status: 'COMPLETED',
    cashier: 'Sarah Brown',
    customer: null
  },
  {
    id: 'TX-20250810-0006',
    date: new Date('2025-08-10T13:15:41'),
    amount: 9200,
    items: 7,
    paymentMethod: 'CASH',
    status: 'COMPLETED',
    cashier: 'Robert Williams',
    customer: 'David Wilson'
  },
  {
    id: 'TX-20250810-0007',
    date: new Date('2025-08-10T14:25:19'),
    amount: 3800,
    items: 2,
    paymentMethod: 'CARD',
    status: 'REFUNDED',
    cashier: 'Mary Johnson',
    customer: null
  },
  {
    id: 'TX-20250810-0008',
    date: new Date('2025-08-10T15:40:37'),
    amount: 11000,
    items: 9,
    paymentMethod: 'CASH',
    status: 'COMPLETED',
    cashier: 'Sarah Brown',
    customer: 'Emma Taylor'
  },
  {
    id: 'TX-20250810-0009',
    date: new Date('2025-08-10T16:20:52'),
    amount: 5400,
    items: 4,
    paymentMethod: 'TRANSFER',
    status: 'PENDING',
    cashier: 'Robert Williams',
    customer: 'Michael Anderson'
  },
  {
    id: 'TX-20250810-0010',
    date: new Date('2025-08-10T17:50:15'),
    amount: 8900,
    items: 6,
    paymentMethod: 'CARD',
    status: 'COMPLETED',
    cashier: 'Mary Johnson',
    customer: null
  }
];

export default function TransactionsPage() {
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [methodFilter, setMethodFilter] = useState('ALL');

  // Return manager dashboard for manager users on other admin pages
  if (user?.role === 'MANAGER' && window.location.pathname !== '/admin/transactions') {
    return <ManagerDashboard />;
  }
  
  // Filter transactions based on search query and filters
  const filteredTransactions = transactionsData.filter(tx => {
    // Search filter
    const matchesSearch = 
      tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.cashier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (tx.customer && tx.customer.toLowerCase().includes(searchQuery.toLowerCase()));
    
    // Status filter
    const matchesStatus = statusFilter === 'ALL' || tx.status === statusFilter;
    
    // Payment method filter
    const matchesMethod = methodFilter === 'ALL' || tx.paymentMethod === methodFilter;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });
  
  // Calculate summary metrics
  const totalAmount = filteredTransactions.reduce((sum, tx) => {
    if (tx.status !== 'REFUNDED') {
      return sum + tx.amount;
    }
    return sum;
  }, 0);
  
  const totalTransactions = filteredTransactions.length;
  const completedTransactions = filteredTransactions.filter(tx => tx.status === 'COMPLETED').length;
  const refundedTransactions = filteredTransactions.filter(tx => tx.status === 'REFUNDED').length;
  const pendingTransactions = filteredTransactions.filter(tx => tx.status === 'PENDING').length;
  
  // Get payment method badge color
  const getPaymentMethodBadgeColor = (method: string) => {
    switch (method) {
      case 'CASH': return 'bg-emerald-100 text-emerald-800';
      case 'CARD': return 'bg-blue-100 text-blue-800';
      case 'TRANSFER': return 'bg-purple-100 text-purple-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };
  
  // Get status badge color
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-emerald-100 text-emerald-800';
      case 'PENDING': return 'bg-amber-100 text-amber-800';
      case 'REFUNDED': return 'bg-red-100 text-red-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-emerald-800">Transactions</h1>
          <p className="text-muted-foreground">View and manage transaction history</p>
        </div>
        <div className="flex items-center gap-2">
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <RefreshCw className="mr-2 h-4 w-4" /> Refresh
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
        </div>
      </div>
      
      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Total Sales</CardDescription>
            <CardTitle className="text-2xl font-bold">{formatCurrency(totalAmount)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">
              {totalTransactions} transactions
            </div>
          </CardContent>
        </Card>
        
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Completed</CardDescription>
            <CardTitle className="text-2xl font-bold">{completedTransactions}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-emerald-600 flex items-center">
              <Check className="h-4 w-4 mr-1" /> 
              {Math.round((completedTransactions / totalTransactions) * 100)}% of total
            </div>
          </CardContent>
        </Card>
        
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Refunded</CardDescription>
            <CardTitle className="text-2xl font-bold">{refundedTransactions}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-red-600 flex items-center">
              <X className="h-4 w-4 mr-1" /> 
              {Math.round((refundedTransactions / totalTransactions) * 100)}% of total
            </div>
          </CardContent>
        </Card>
        
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Pending</CardDescription>
            <CardTitle className="text-2xl font-bold">{pendingTransactions}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-amber-600 flex items-center">
              <Calendar className="h-4 w-4 mr-1" /> 
              {Math.round((pendingTransactions / totalTransactions) * 100)}% of total
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Transactions table */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <CardTitle>Transaction History</CardTitle>
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <div className="w-full sm:w-auto flex gap-2">
                <Select 
                  defaultValue="ALL" 
                  onValueChange={(value) => setStatusFilter(value)}
                >
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">All Statuses</SelectItem>
                    <SelectItem value="COMPLETED">Completed</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="REFUNDED">Refunded</SelectItem>
                  </SelectContent>
                </Select>
                <Select 
                  defaultValue="ALL"
                  onValueChange={(value) => setMethodFilter(value)}
                >
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Payment Method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">All Methods</SelectItem>
                    <SelectItem value="CASH">Cash</SelectItem>
                    <SelectItem value="CARD">Card</SelectItem>
                    <SelectItem value="TRANSFER">Transfer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex w-full sm:w-auto items-center space-x-2">
                <Input
                  placeholder="Search transactions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-emerald-200 focus:border-emerald-500"
                />
                <Button type="submit" size="icon" className="bg-emerald-600 hover:bg-emerald-700">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader className="bg-emerald-50">
                <TableRow>
                  <TableHead className="w-[180px]">
                    <div className="flex items-center">
                      Transaction ID
                      <ArrowDownUp className="ml-2 h-4 w-4" />
                    </div>
                  </TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Cashier</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8">
                      <p className="text-muted-foreground">No transactions found.</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTransactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell className="font-medium">{tx.id}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span>{formatDate(tx.date)}</span>
                          <span className="text-xs text-muted-foreground">
                            {new Date(tx.date).toLocaleTimeString()}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>{formatCurrency(tx.amount)}</TableCell>
                      <TableCell>{tx.items}</TableCell>
                      <TableCell>
                        <Badge className={getPaymentMethodBadgeColor(tx.paymentMethod)}>
                          <CreditCard className="h-3 w-3 mr-1" /> {tx.paymentMethod}
                        </Badge>
                      </TableCell>
                      <TableCell>{tx.cashier}</TableCell>
                      <TableCell>
                        <Badge className={getStatusBadgeColor(tx.status)}>
                          {tx.status === 'COMPLETED' && <Check className="h-3 w-3 mr-1" />}
                          {tx.status === 'PENDING' && <Calendar className="h-3 w-3 mr-1" />}
                          {tx.status === 'REFUNDED' && <X className="h-3 w-3 mr-1" />}
                          {tx.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <ChevronDown className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" /> View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Receipt className="h-4 w-4 mr-2" /> Print Receipt
                            </DropdownMenuItem>
                            {tx.status !== 'REFUNDED' && (
                              <DropdownMenuItem className="text-red-600">
                                <X className="h-4 w-4 mr-2" /> Process Refund
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-end space-x-2 py-4">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled>
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
