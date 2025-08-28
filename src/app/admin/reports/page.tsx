'use client';

import { useState } from 'react';
import { useAuthStore } from '@/stores/auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCaption, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { 
  BarChart, 
  Calendar,
  ChevronDown, 
  Download, 
  FileSpreadsheet, 
  FileText, 
  Filter, 
  Printer,
  RefreshCw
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatCurrency, formatDate } from '@/lib/utils';
import ManagerDashboard from '@/components/manager/manager-dashboard';

// Mock data for reports
const salesData = [
  {
    id: '1',
    date: new Date('2025-08-01'),
    totalSales: 125000.00,
    totalTransactions: 56,
    averageSale: 2232.14,
    topSeller: 'Bread',
    status: 'COMPLETED'
  },
  {
    id: '2',
    date: new Date('2025-08-02'),
    totalSales: 145000.00,
    totalTransactions: 67,
    averageSale: 2164.17,
    topSeller: 'Milk',
    status: 'COMPLETED'
  },
  {
    id: '3',
    date: new Date('2025-08-03'),
    totalSales: 98000.00,
    totalTransactions: 42,
    averageSale: 2333.33,
    topSeller: 'Eggs',
    status: 'COMPLETED'
  },
  {
    id: '4',
    date: new Date('2025-08-04'),
    totalSales: 110000.00,
    totalTransactions: 49,
    averageSale: 2244.89,
    topSeller: 'Rice',
    status: 'COMPLETED'
  },
  {
    id: '5',
    date: new Date('2025-08-05'),
    totalSales: 135000.00,
    totalTransactions: 61,
    averageSale: 2213.11,
    topSeller: 'Cooking Oil',
    status: 'PENDING'
  },
  {
    id: '6',
    date: new Date('2025-08-06'),
    totalSales: 150000.00,
    totalTransactions: 70,
    averageSale: 2142.85,
    topSeller: 'Sugar',
    status: 'PENDING'
  },
  {
    id: '7',
    date: new Date('2025-08-07'),
    totalSales: 175000.00,
    totalTransactions: 78,
    averageSale: 2243.59,
    topSeller: 'Flour',
    status: 'PENDING'
  }
];

const inventoryReports = [
  {
    id: '1',
    date: new Date('2025-08-01'),
    totalItems: 1250,
    lowStock: 8,
    outOfStock: 2,
    valueOfInventory: 980000.00,
    status: 'COMPLETED'
  },
  {
    id: '2',
    date: new Date('2025-08-02'),
    totalItems: 1248,
    lowStock: 10,
    outOfStock: 4,
    valueOfInventory: 975000.00,
    status: 'COMPLETED'
  },
  {
    id: '3',
    date: new Date('2025-08-03'),
    totalItems: 1245,
    lowStock: 12,
    outOfStock: 5,
    valueOfInventory: 970000.00,
    status: 'COMPLETED'
  },
  {
    id: '4',
    date: new Date('2025-08-04'),
    totalItems: 1260,
    lowStock: 7,
    outOfStock: 1,
    valueOfInventory: 990000.00,
    status: 'COMPLETED'
  },
  {
    id: '5',
    date: new Date('2025-08-05'),
    totalItems: 1265,
    lowStock: 6,
    outOfStock: 0,
    valueOfInventory: 995000.00,
    status: 'PENDING'
  }
];

// Staff performance report mock data
const staffReports = [
  {
    id: '1',
    name: 'Mary Johnson',
    totalSales: 450000.00,
    totalTransactions: 198,
    averageTicket: 2272.73,
    returns: 3,
    performance: 'High'
  },
  {
    id: '2',
    name: 'Robert Williams',
    totalSales: 380000.00,
    totalTransactions: 167,
    averageTicket: 2275.45,
    returns: 2,
    performance: 'High'
  },
  {
    id: '3',
    name: 'Sarah Brown',
    totalSales: 320000.00,
    totalTransactions: 145,
    averageTicket: 2206.90,
    returns: 5,
    performance: 'Medium'
  },
  {
    id: '4',
    name: 'James Miller',
    totalSales: 300000.00,
    totalTransactions: 139,
    averageTicket: 2158.27,
    returns: 6,
    performance: 'Medium'
  },
  {
    id: '5',
    name: 'Patricia Davis',
    totalSales: 270000.00,
    totalTransactions: 128,
    averageTicket: 2109.38,
    returns: 8,
    performance: 'Low'
  }
];

export default function ReportsPage() {
  const { user } = useAuthStore();
  const [reportPeriod, setReportPeriod] = useState('week');
  
  // Return manager dashboard for manager users on other admin pages
  if (user?.role === 'MANAGER' && window.location.pathname !== '/admin/reports') {
    return <ManagerDashboard />;
  }
  
  // Calculate total metrics
  const totalSales = salesData.reduce((sum, day) => sum + day.totalSales, 0);
  const totalTransactions = salesData.reduce((sum, day) => sum + day.totalTransactions, 0);
  const averageSale = totalSales / totalTransactions;
  
  // Generate performance badge color
  const getPerformanceBadgeColor = (performance: string) => {
    switch (performance) {
      case 'High': return 'bg-emerald-100 text-emerald-800';
      case 'Medium': return 'bg-amber-100 text-amber-800';
      case 'Low': return 'bg-red-100 text-red-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };
  
  // Generate status badge color
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-emerald-100 text-emerald-800';
      case 'PENDING': return 'bg-amber-100 text-amber-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-emerald-800">Reports</h1>
          <p className="text-muted-foreground">View and generate store reports</p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="week">
            <SelectTrigger className="w-36">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <RefreshCw className="mr-2 h-4 w-4" /> Refresh
          </Button>
        </div>
      </div>
      
      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Total Sales</CardDescription>
            <CardTitle className="text-2xl font-bold">{formatCurrency(totalSales)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground flex justify-between">
              <span>Period: {reportPeriod === 'week' ? 'This Week' : 'This Month'}</span>
              <span>Transactions: {totalTransactions}</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Average Sale</CardDescription>
            <CardTitle className="text-2xl font-bold">{formatCurrency(averageSale)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">
              Per transaction average
            </div>
          </CardContent>
        </Card>
        
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Inventory Value</CardDescription>
            <CardTitle className="text-2xl font-bold">
              {formatCurrency(inventoryReports[inventoryReports.length - 1].valueOfInventory)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground flex justify-between">
              <span>Items: {inventoryReports[inventoryReports.length - 1].totalItems}</span>
              <span>Low Stock: {inventoryReports[inventoryReports.length - 1].lowStock}</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Report tabs */}
      <Tabs defaultValue="sales" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sales">Sales Reports</TabsTrigger>
          <TabsTrigger value="inventory">Inventory Reports</TabsTrigger>
          <TabsTrigger value="staff">Staff Performance</TabsTrigger>
        </TabsList>
        
        {/* Sales Reports */}
        <TabsContent value="sales" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle>Daily Sales Summary</CardTitle>
                <div className="flex items-center gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="h-8 gap-1">
                        <Filter className="h-4 w-4" />
                        <span>Filter</span>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Filter Options</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Highest Sales</DropdownMenuItem>
                      <DropdownMenuItem>Lowest Sales</DropdownMenuItem>
                      <DropdownMenuItem>Most Transactions</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Show Completed Only</DropdownMenuItem>
                      <DropdownMenuItem>Show Pending Only</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="h-8 gap-1">
                        <Download className="h-4 w-4" />
                        <span>Export</span>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Export Options</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <FileText className="h-4 w-4 mr-2" /> Export as PDF
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <FileSpreadsheet className="h-4 w-4 mr-2" /> Export as Excel
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Printer className="h-4 w-4 mr-2" /> Print Report
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader className="bg-emerald-50">
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Total Sales</TableHead>
                    <TableHead>Transactions</TableHead>
                    <TableHead>Avg. Sale</TableHead>
                    <TableHead>Top Selling Item</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salesData.map((day) => (
                    <TableRow key={day.id}>
                      <TableCell>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                          {formatDate(day.date)}
                        </div>
                      </TableCell>
                      <TableCell>{formatCurrency(day.totalSales)}</TableCell>
                      <TableCell>{day.totalTransactions}</TableCell>
                      <TableCell>{formatCurrency(day.averageSale)}</TableCell>
                      <TableCell>{day.topSeller}</TableCell>
                      <TableCell>
                        <Badge className={getStatusBadgeColor(day.status)}>
                          {day.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <BarChart className="h-4 w-4 mr-1" /> View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Inventory Reports */}
        <TabsContent value="inventory" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle>Inventory Reports</CardTitle>
                <div className="flex items-center gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="h-8 gap-1">
                        <Filter className="h-4 w-4" />
                        <span>Filter</span>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Filter Options</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Highest Value</DropdownMenuItem>
                      <DropdownMenuItem>Lowest Value</DropdownMenuItem>
                      <DropdownMenuItem>Most Low Stock</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Show Completed Only</DropdownMenuItem>
                      <DropdownMenuItem>Show Pending Only</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Button variant="outline" className="h-8 gap-1">
                    <Download className="h-4 w-4" /> Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader className="bg-emerald-50">
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Total Items</TableHead>
                    <TableHead>Low Stock</TableHead>
                    <TableHead>Out of Stock</TableHead>
                    <TableHead>Value of Inventory</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inventoryReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                          {formatDate(report.date)}
                        </div>
                      </TableCell>
                      <TableCell>{report.totalItems}</TableCell>
                      <TableCell>{report.lowStock}</TableCell>
                      <TableCell>{report.outOfStock}</TableCell>
                      <TableCell>{formatCurrency(report.valueOfInventory)}</TableCell>
                      <TableCell>
                        <Badge className={getStatusBadgeColor(report.status)}>
                          {report.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <BarChart className="h-4 w-4 mr-1" /> View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Staff Performance */}
        <TabsContent value="staff" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle>Staff Performance</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" className="h-8 gap-1">
                    <Filter className="h-4 w-4" /> Filter
                  </Button>
                  <Button variant="outline" className="h-8 gap-1">
                    <Download className="h-4 w-4" /> Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader className="bg-emerald-50">
                  <TableRow>
                    <TableHead>Staff Member</TableHead>
                    <TableHead>Total Sales</TableHead>
                    <TableHead>Transactions</TableHead>
                    <TableHead>Avg. Ticket</TableHead>
                    <TableHead>Returns</TableHead>
                    <TableHead>Performance</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {staffReports.map((staff) => (
                    <TableRow key={staff.id}>
                      <TableCell>
                        <div className="font-medium">{staff.name}</div>
                      </TableCell>
                      <TableCell>{formatCurrency(staff.totalSales)}</TableCell>
                      <TableCell>{staff.totalTransactions}</TableCell>
                      <TableCell>{formatCurrency(staff.averageTicket)}</TableCell>
                      <TableCell>{staff.returns}</TableCell>
                      <TableCell>
                        <Badge className={getPerformanceBadgeColor(staff.performance)}>
                          {staff.performance}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <BarChart className="h-4 w-4 mr-1" /> View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
